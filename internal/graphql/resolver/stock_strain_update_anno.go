package resolver

import (
	"context"
	"fmt"
	"strings"

	A "github.com/IBM/fp-go/v2/array"
	E "github.com/IBM/fp-go/v2/either"
	EQ "github.com/IBM/fp-go/v2/eq"
	F "github.com/IBM/fp-go/v2/function"
	IOE "github.com/IBM/fp-go/v2/ioeither"
	L "github.com/IBM/fp-go/v2/optics/lens"
	O "github.com/IBM/fp-go/v2/option"
	PR "github.com/IBM/fp-go/v2/pair"
	P "github.com/IBM/fp-go/v2/predicate"
	R "github.com/IBM/fp-go/v2/record"
	S "github.com/IBM/fp-go/v2/string"
	ioeutils "github.com/dictyBase/fp-go-loom/ioeitherutils"
	predarrays "github.com/dictyBase/fp-go-loom/predicate/array"
	anno "github.com/dictyBase/go-genproto/dictybaseapis/annotation"
	"github.com/dictyBase/graphql-server/internal/graphql/models"
	"github.com/dictyBase/graphql-server/internal/registry"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/types/known/emptypb"
)

const (
	strainCharacteristicsListLimit = int64(100)
	annotationResourceType         = "annotation"
)

// strainAnnoUpdateCtx carries the immutable request parameters through the
// updateStrain annotation synchronization pipeline.
type strainAnnoUpdateCtx struct {
	gctx     context.Context
	client   anno.TaggedAnnotationServiceClient
	strainID string
	input    *models.UpdateStrainInput
}

// singleAnnoTask describes one scalar (or joined-genotype) annotation
// synchronization step.
type singleAnnoTask struct {
	ctx      strainAnnoUpdateCtx
	ontology string
	tag      string
	value    string
	existing O.Option[*anno.TaggedAnnotation]
}

// characteristicsDiffState carries the existing and desired strain
// characteristics through the diff-and-sync pipeline.
type characteristicsDiffState struct {
	ctx      strainAnnoUpdateCtx
	desired  []string
	existing []*anno.TaggedAnnotationCollection_Data
	toDelete []string
	toCreate []string
}

// inStockTask carries the inventory toggle target and its current annotation.
type inStockTask struct {
	ctx      strainAnnoUpdateCtx
	desired  bool
	existing O.Option[*anno.TaggedAnnotation]
}

// ── state lenses ────────────────────────────────────────────────────────────

var (
	annoUpdateInputLens = L.MakeLens(
		func(s strainAnnoUpdateCtx) *models.UpdateStrainInput {
			return s.input
		},
		func(
			s strainAnnoUpdateCtx,
			v *models.UpdateStrainInput,
		) strainAnnoUpdateCtx {
			s.input = v
			return s
		},
	)
	singleAnnoExistingLens = L.MakeLens(
		func(s singleAnnoTask) O.Option[*anno.TaggedAnnotation] {
			return s.existing
		},
		func(
			s singleAnnoTask,
			v O.Option[*anno.TaggedAnnotation],
		) singleAnnoTask {
			s.existing = v
			return s
		},
	)
	characteristicsDiffExistingLens = L.MakeLens(
		func(s characteristicsDiffState) []*anno.TaggedAnnotationCollection_Data {
			return s.existing
		},
		func(
			s characteristicsDiffState,
			v []*anno.TaggedAnnotationCollection_Data,
		) characteristicsDiffState {
			s.existing = v
			return s
		},
	)
	characteristicsDiffToDeleteLens = L.MakeLens(
		func(s characteristicsDiffState) []string {
			return s.toDelete
		},
		func(
			s characteristicsDiffState,
			v []string,
		) characteristicsDiffState {
			s.toDelete = v
			return s
		},
	)
	characteristicsDiffToCreateLens = L.MakeLens(
		func(s characteristicsDiffState) []string {
			return s.toCreate
		},
		func(
			s characteristicsDiffState,
			v []string,
		) characteristicsDiffState {
			s.toCreate = v
			return s
		},
	)
	inStockExistingLens = L.MakeLens(
		func(s inStockTask) O.Option[*anno.TaggedAnnotation] {
			return s.existing
		},
		func(
			s inStockTask,
			v O.Option[*anno.TaggedAnnotation],
		) inStockTask {
			s.existing = v
			return s
		},
	)
)

// ── predicates & status helpers ─────────────────────────────────────────────

var (
	annoCodeEq = EQ.FromStrictEquals[codes.Code]()

	isAnnoNotFound = F.Flow2(
		status.Code,
		EQ.Equals(annoCodeEq)(codes.NotFound),
	)

	isNonBlankString = F.Flow2(
		strings.TrimSpace,
		S.IsNonEmpty,
	)

	hasUpdateStrainInput = F.Pipe1(
		P.IsNonZero[*models.UpdateStrainInput](),
		P.ContraMap(annoUpdateInputLens.Get),
	)

	hasNonBlankTaskValue = F.Pipe1(
		isNonBlankString,
		P.ContraMap(func(task singleAnnoTask) string { return task.value }),
	)

	isInStockDesired = func(task inStockTask) bool { return task.desired }

	recoverNotFoundAnno = F.Pipe1(
		isAnnoNotFound,
		P.Fold(
			IOE.Left[O.Option[*anno.TaggedAnnotation]],
			F.Constant1[error](
				IOE.Of[error](O.None[*anno.TaggedAnnotation]()),
			),
		),
	)

	recoverNotFoundCharacteristicsList = F.Pipe1(
		isAnnoNotFound,
		P.Fold(
			IOE.Left[[]*anno.TaggedAnnotationCollection_Data],
			F.Constant1[error](
				IOE.Of[error]([]*anno.TaggedAnnotationCollection_Data{}),
			),
		),
	)
)

// ── entrypoint ──────────────────────────────────────────────────────────────

func updateStrainAnnotations(
	ctx context.Context,
	client anno.TaggedAnnotationServiceClient,
	strainID string,
	input *models.UpdateStrainInput,
) error {
	return F.Pipe2(
		runStrainAnnoUpdatePipeline(strainAnnoUpdateCtx{
			gctx:     ctx,
			client:   client,
			strainID: strainID,
			input:    input,
		}),
		ioeutils.ToEither[error, strainAnnoUpdateCtx],
		E.Fold(
			F.Identity[error],
			F.Constant1[strainAnnoUpdateCtx, error](nil),
		),
	)
}

var runStrainAnnoUpdatePipeline = F.Pipe1(
	hasUpdateStrainInput,
	P.Fold(
		IOE.Of[error, strainAnnoUpdateCtx],
		F.Flow4(
			IOE.Of[error, strainAnnoUpdateCtx],
			IOE.ChainFirst(syncScalarAndGenotypeAnnos),
			IOE.ChainFirst(syncCharacteristicsAnno),
			IOE.ChainFirst(syncInStockAnno),
		),
	),
)

// ── scalar & genotype annotations ───────────────────────────────────────────

type scalarSpecDef struct {
	ontology string
	tag      string
	extract  func(*models.UpdateStrainInput) O.Option[string]
}

var scalarAnnoSpecDefs = []scalarSpecDef{
	{
		ontology: registry.DictyAnnoOntology,
		tag:      registry.SysnameTag,
		extract: func(in *models.UpdateStrainInput) O.Option[string] {
			return O.FromNillable2(in.SystematicName)
		},
	},
	{
		ontology: registry.DictyAnnoOntology,
		tag:      registry.MuttypeTag,
		extract: func(in *models.UpdateStrainInput) O.Option[string] {
			return O.FromNillable2(in.GeneticModification)
		},
	},
	{
		ontology: registry.MutagenesisOntology,
		tag:      registry.MutmethodTag,
		extract: func(in *models.UpdateStrainInput) O.Option[string] {
			return O.FromNillable2(in.MutagenesisMethod)
		},
	},
	{
		ontology: registry.DictyAnnoOntology,
		tag:      registry.GenoTag,
		extract: func(in *models.UpdateStrainInput) O.Option[string] {
			return F.Pipe2(
				in.Genotypes,
				O.FromPredicate(A.IsNonNil[string]),
				O.Map(S.Join(",")),
			)
		},
	},
}

func buildSingleAnnoTasks(ctx strainAnnoUpdateCtx) []singleAnnoTask {
	return F.Pipe1(
		scalarAnnoSpecDefs,
		A.FilterMap(func(def scalarSpecDef) O.Option[singleAnnoTask] {
			return F.Pipe1(
				def.extract(ctx.input),
				O.Map(func(val string) singleAnnoTask {
					return singleAnnoTask{
						ctx:      ctx,
						ontology: def.ontology,
						tag:      def.tag,
						value:    val,
					}
				}),
			)
		}),
	)
}

func syncScalarAndGenotypeAnnos(
	ctx strainAnnoUpdateCtx,
) IOE.IOEither[error, []struct{}] {
	return F.Pipe1(
		buildSingleAnnoTasks(ctx),
		IOE.TraverseArraySeq(runSingleAnnoTask),
	)
}

func runSingleAnnoTask(task singleAnnoTask) IOE.IOEither[error, struct{}] {
	return F.Pipe2(
		IOE.Of[error](task),
		IOE.Bind(
			singleAnnoExistingLens.Set,
			func(t singleAnnoTask) IOE.IOEither[error, O.Option[*anno.TaggedAnnotation]] {
				return fetchExistingEntryAnno(t.ctx, t.ontology, t.tag)
			},
		),
		IOE.Chain(applySingleAnnoTask),
	)
}

var applySingleAnnoTask = F.Pipe1(
	hasNonBlankTaskValue,
	P.Fold(
		clearExistingAnno,
		upsertSingleAnno,
	),
)

func clearExistingAnno(task singleAnnoTask) IOE.IOEither[error, struct{}] {
	return F.Pipe1(
		task.existing,
		O.Fold(
			F.Constant(IOE.Of[error](struct{}{})),
			func(existing *anno.TaggedAnnotation) IOE.IOEither[error, struct{}] {
				return deleteAnnoByID(task.ctx, existing.Data.Id)
			},
		),
	)
}

func upsertSingleAnno(task singleAnnoTask) IOE.IOEither[error, struct{}] {
	hasSameValue := F.Pipe1(
		S.Equals(task.value),
		P.ContraMap(func(cur *anno.TaggedAnnotation) string {
			return cur.Data.Attributes.Value
		}),
	)
	updateIfChanged := F.Pipe1(
		hasSameValue,
		P.Fold(
			func(cur *anno.TaggedAnnotation) IOE.IOEither[error, struct{}] {
				return updateTaggedAnno(task.ctx, cur.Data.Id, task.value)
			},
			F.Constant1[*anno.TaggedAnnotation](IOE.Of[error](struct{}{})),
		),
	)
	return F.Pipe1(
		task.existing,
		O.Fold(
			func() IOE.IOEither[error, struct{}] {
				return createTaggedAnno(
					task.ctx,
					task.ontology,
					task.tag,
					task.value,
				)
			},
			updateIfChanged,
		),
	)
}

// ── characteristics annotations ─────────────────────────────────────────────

func syncCharacteristicsAnno(
	ctx strainAnnoUpdateCtx,
) IOE.IOEither[error, struct{}] {
	return F.Pipe2(
		ctx.input.Characteristics,
		O.FromPredicate(A.IsNonNil[string]),
		O.Fold(
			F.Constant(IOE.Of[error](struct{}{})),
			func(desired []string) IOE.IOEither[error, struct{}] {
				return runCharacteristicsDiff(characteristicsDiffState{
					ctx:     ctx,
					desired: normalizeUniqueTags(desired),
				})
			},
		),
	)
}

func normalizeUniqueTags(tags []string) []string {
	return F.Pipe2(
		tags,
		A.Filter(isNonBlankString),
		A.Uniq(F.Identity[string]),
	)
}

func runCharacteristicsDiff(
	state characteristicsDiffState,
) IOE.IOEither[error, struct{}] {
	return F.Pipe4(
		IOE.Of[error](state),
		IOE.Bind(
			characteristicsDiffExistingLens.Set,
			func(s characteristicsDiffState) IOE.IOEither[error, []*anno.TaggedAnnotationCollection_Data] {
				return fetchStrainCharacteristics(s.ctx)
			},
		),
		IOE.Map[error](computeCharacteristicDiff),
		IOE.ChainFirst(deleteRemovedCharacteristics),
		IOE.Chain(createAddedCharacteristics),
	)
}

func toTagSet(tags []string) R.Record[string, struct{}] {
	return F.Pipe2(
		tags,
		A.Map(func(tag string) R.Entry[string, struct{}] {
			return PR.MakePair(tag, struct{}{})
		}),
		R.FromEntries[string, struct{}],
	)
}

func computeCharacteristicDiff(
	state characteristicsDiffState,
) characteristicsDiffState {
	desiredSet := toTagSet(state.desired)
	keptTags := F.Pipe2(
		state.existing,
		A.FilterMap(func(
			item *anno.TaggedAnnotationCollection_Data,
		) O.Option[string] {
			return F.Pipe2(
				desiredSet,
				R.Lookup[struct{}](item.Attributes.Tag),
				O.Map(F.Constant1[struct{}](item.Attributes.Tag)),
			)
		}),
		toTagSet,
	)
	toDelete := F.Pipe1(
		state.existing,
		A.FilterMap(func(
			item *anno.TaggedAnnotationCollection_Data,
		) O.Option[string] {
			return F.Pipe2(
				desiredSet,
				R.Lookup[struct{}](item.Attributes.Tag),
				O.Fold(
					func() O.Option[string] { return O.Some(item.Id) },
					F.Constant1[struct{}](O.None[string]()),
				),
			)
		}),
	)
	toCreate := F.Pipe1(
		state.desired,
		A.Filter(func(tag string) bool {
			return !R.Has(tag, keptTags)
		}),
	)
	return F.Pipe2(
		state,
		characteristicsDiffToDeleteLens.Set(toDelete),
		characteristicsDiffToCreateLens.Set(toCreate),
	)
}

func deleteRemovedCharacteristics(
	state characteristicsDiffState,
) IOE.IOEither[error, []struct{}] {
	return F.Pipe1(
		state.toDelete,
		IOE.TraverseArraySeq(func(id string) IOE.IOEither[error, struct{}] {
			return deleteAnnoByID(state.ctx, id)
		}),
	)
}

func createAddedCharacteristics(
	state characteristicsDiffState,
) IOE.IOEither[error, struct{}] {
	return F.Pipe2(
		state.toCreate,
		IOE.TraverseArraySeq(func(tag string) IOE.IOEither[error, struct{}] {
			return createTaggedAnno(
				state.ctx,
				registry.StrainCharOnto,
				tag,
				registry.EmptyValue,
			)
		}),
		IOE.MapTo[error, []struct{}](struct{}{}),
	)
}

// ── in_stock inventory annotation ───────────────────────────────────────────

func syncInStockAnno(
	ctx strainAnnoUpdateCtx,
) IOE.IOEither[error, struct{}] {
	return F.Pipe1(
		O.FromNillable2(ctx.input.InStock),
		O.Fold(
			F.Constant(IOE.Of[error](struct{}{})),
			func(desired bool) IOE.IOEither[error, struct{}] {
				return runInStockTask(inStockTask{
					ctx:     ctx,
					desired: desired,
				})
			},
		),
	)
}

func runInStockTask(task inStockTask) IOE.IOEither[error, struct{}] {
	return F.Pipe2(
		IOE.Of[error](task),
		IOE.Bind(
			inStockExistingLens.Set,
			func(t inStockTask) IOE.IOEither[error, O.Option[*anno.TaggedAnnotation]] {
				return fetchExistingEntryAnno(
					t.ctx,
					registry.StrainInvOnto,
					registry.StrainInvTag,
				)
			},
		),
		IOE.Chain(applyInStockTask),
	)
}

var applyInStockTask = F.Pipe1(
	isInStockDesired,
	P.Fold(
		removeInStockAnno,
		ensureInStockAnno,
	),
)

func ensureInStockAnno(task inStockTask) IOE.IOEither[error, struct{}] {
	return F.Pipe1(
		task.existing,
		O.Fold(
			func() IOE.IOEither[error, struct{}] {
				return createTaggedAnno(
					task.ctx,
					registry.StrainInvOnto,
					registry.StrainInvTag,
					registry.StrainInvTag,
				)
			},
			F.Constant1[*anno.TaggedAnnotation](IOE.Of[error](struct{}{})),
		),
	)
}

func removeInStockAnno(task inStockTask) IOE.IOEither[error, struct{}] {
	return F.Pipe1(
		task.existing,
		O.Fold(
			F.Constant(IOE.Of[error](struct{}{})),
			func(existing *anno.TaggedAnnotation) IOE.IOEither[error, struct{}] {
				return deleteAnnoByID(task.ctx, existing.Data.Id)
			},
		),
	)
}

// ── gRPC IOEither primitives ────────────────────────────────────────────────

func fetchExistingEntryAnno(
	ctx strainAnnoUpdateCtx,
	ontology, tag string,
) IOE.IOEither[error, O.Option[*anno.TaggedAnnotation]] {
	return F.Pipe2(
		IOE.TryCatchError(func() (*anno.TaggedAnnotation, error) {
			return ctx.client.GetEntryAnnotation(
				ctx.gctx,
				&anno.EntryAnnotationRequest{
					EntryId:  ctx.strainID,
					Ontology: ontology,
					Tag:      tag,
				},
			)
		}),
		IOE.Map[error](O.Some[*anno.TaggedAnnotation]),
		IOE.OrElse(recoverNotFoundAnno),
	)
}

func fetchStrainCharacteristics(
	ctx strainAnnoUpdateCtx,
) IOE.IOEither[error, []*anno.TaggedAnnotationCollection_Data] {
	return F.Pipe2(
		IOE.TryCatchError(func() (*anno.TaggedAnnotationCollection, error) {
			return ctx.client.ListAnnotations(
				ctx.gctx,
				&anno.ListParameters{
					Limit: strainCharacteristicsListLimit,
					Filter: fmt.Sprintf(
						"entry_id===%s;ontology===%s",
						ctx.strainID,
						registry.StrainCharOnto,
					),
				},
			)
		}),
		IOE.Map[error](func(
			col *anno.TaggedAnnotationCollection,
		) []*anno.TaggedAnnotationCollection_Data {
			return F.Pipe2(
				col.Data,
				O.FromPredicate(
					predarrays.IsNonEmpty[*anno.TaggedAnnotationCollection_Data](),
				),
				O.GetOrElse(
					F.Constant([]*anno.TaggedAnnotationCollection_Data{}),
				),
			)
		}),
		IOE.OrElse(recoverNotFoundCharacteristicsList),
	)
}

func createTaggedAnno(
	ctx strainAnnoUpdateCtx,
	ontology, tag, value string,
) IOE.IOEither[error, struct{}] {
	return F.Pipe1(
		IOE.TryCatchError(func() (*anno.TaggedAnnotation, error) {
			return ctx.client.CreateAnnotation(
				ctx.gctx,
				&anno.NewTaggedAnnotation{
					Data: &anno.NewTaggedAnnotation_Data{
						Type: annotationResourceType,
						Attributes: &anno.NewTaggedAnnotationAttributes{
							Value:     value,
							CreatedBy: ctx.input.UpdatedBy,
							EntryId:   ctx.strainID,
							Ontology:  ontology,
							Tag:       tag,
						},
					},
				},
			)
		}),
		IOE.MapTo[error, *anno.TaggedAnnotation](struct{}{}),
	)
}

func updateTaggedAnno(
	ctx strainAnnoUpdateCtx,
	annoID, value string,
) IOE.IOEither[error, struct{}] {
	return F.Pipe1(
		IOE.TryCatchError(func() (*anno.TaggedAnnotation, error) {
			return ctx.client.UpdateAnnotation(
				ctx.gctx,
				&anno.TaggedAnnotationUpdate{
					Data: &anno.TaggedAnnotationUpdate_Data{
						Type: annotationResourceType,
						Id:   annoID,
						Attributes: &anno.TaggedAnnotationUpdateAttributes{
							Value:         value,
							EditableValue: value,
							CreatedBy:     ctx.input.UpdatedBy,
						},
					},
				},
			)
		}),
		IOE.MapTo[error, *anno.TaggedAnnotation](struct{}{}),
	)
}

func deleteAnnoByID(
	ctx strainAnnoUpdateCtx,
	annoID string,
) IOE.IOEither[error, struct{}] {
	return F.Pipe1(
		IOE.TryCatchError(func() (*emptypb.Empty, error) {
			return ctx.client.DeleteAnnotation(
				ctx.gctx,
				&anno.DeleteAnnotationRequest{
					Id:    annoID,
					Purge: false,
				},
			)
		}),
		IOE.MapTo[error, *emptypb.Empty](struct{}{}),
	)
}
