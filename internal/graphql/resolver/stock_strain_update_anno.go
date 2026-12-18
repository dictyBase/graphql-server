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

// charDiffState carries the existing and desired strain characteristics
// through the diff-and-sync pipeline.
type charDiffState struct {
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
	charDiffExistingLens = L.MakeLens(
		func(s charDiffState) []*anno.TaggedAnnotationCollection_Data {
			return s.existing
		},
		func(
			s charDiffState,
			v []*anno.TaggedAnnotationCollection_Data,
		) charDiffState {
			s.existing = v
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

	recoverNotFoundAnno = P.Fold(
		IOE.Left[O.Option[*anno.TaggedAnnotation]],
		F.Constant1[error](
			IOE.Of[error](O.None[*anno.TaggedAnnotation]()),
		),
	)(isAnnoNotFound)

	recoverNotFoundCharList = P.Fold(
		IOE.Left[[]*anno.TaggedAnnotationCollection_Data],
		F.Constant1[error](
			IOE.Of[error]([]*anno.TaggedAnnotationCollection_Data{}),
		),
	)(isAnnoNotFound)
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

var runStrainAnnoUpdatePipeline = P.Fold(
	IOE.Of[error, strainAnnoUpdateCtx],
	F.Flow4(
		IOE.Of[error, strainAnnoUpdateCtx],
		IOE.ChainFirst(syncScalarAndGenotypeAnnos),
		IOE.ChainFirst(syncCharacteristicsAnno),
		IOE.ChainFirst(syncInStockAnno),
	),
)(hasUpdateStrainInput)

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
				O.FromPredicate(func(gs []string) bool {
					return gs != nil
				}),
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
		fetchExistingEntryAnno(
			task.ctx,
			task.ontology,
			task.tag,
		),
		IOE.Map[error](func(existing O.Option[*anno.TaggedAnnotation]) singleAnnoTask {
			return singleAnnoExistingLens.Set(existing)(task)
		}),
		IOE.Chain(applySingleAnnoTask),
	)
}

var applySingleAnnoTask = P.Fold(
	clearExistingAnno,
	upsertSingleAnno,
)(hasNonBlankTaskValue)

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
			func(existing *anno.TaggedAnnotation) IOE.IOEither[error, struct{}] {
				return P.Fold(
					func(cur *anno.TaggedAnnotation) IOE.IOEither[error, struct{}] {
						return updateTaggedAnno(task.ctx, cur.Data.Id, task.value)
					},
					F.Constant1[*anno.TaggedAnnotation](
						IOE.Of[error](struct{}{}),
					),
				)(func(cur *anno.TaggedAnnotation) bool {
					return cur.Data.Attributes.Value == task.value
				})(existing)
			},
		),
	)
}

// ── characteristics annotations ─────────────────────────────────────────────

func syncCharacteristicsAnno(
	ctx strainAnnoUpdateCtx,
) IOE.IOEither[error, struct{}] {
	return F.Pipe2(
		ctx.input.Characteristics,
		O.FromPredicate(func(cs []string) bool { return cs != nil }),
		O.Fold(
			F.Constant(IOE.Of[error](struct{}{})),
			func(desired []string) IOE.IOEither[error, struct{}] {
				return runCharacteristicsDiff(charDiffState{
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
	state charDiffState,
) IOE.IOEither[error, struct{}] {
	return F.Pipe4(
		fetchStrainCharacteristics(state.ctx),
		IOE.Map[error](func(
			existing []*anno.TaggedAnnotationCollection_Data,
		) charDiffState {
			return charDiffExistingLens.Set(existing)(state)
		}),
		IOE.Map[error](computeCharacteristicDiff),
		IOE.ChainFirst(deleteRemovedCharacteristics),
		IOE.Chain(createAddedCharacteristics),
	)
}

func toTagSet(tags []string) map[string]struct{} {
	return A.Reduce(
		func(acc map[string]struct{}, tag string) map[string]struct{} {
			acc[tag] = struct{}{}
			return acc
		},
		make(map[string]struct{}, len(tags)),
	)(tags)
}

func computeCharacteristicDiff(state charDiffState) charDiffState {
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
	state.toDelete = F.Pipe1(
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
	state.toCreate = F.Pipe1(
		state.desired,
		A.Filter(func(tag string) bool {
			return O.IsNone(R.Lookup[struct{}](tag)(keptTags))
		}),
	)
	return state
}

func deleteRemovedCharacteristics(
	state charDiffState,
) IOE.IOEither[error, []struct{}] {
	return F.Pipe1(
		state.toDelete,
		IOE.TraverseArraySeq(func(id string) IOE.IOEither[error, struct{}] {
			return deleteAnnoByID(state.ctx, id)
		}),
	)
}

func createAddedCharacteristics(
	state charDiffState,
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
		fetchExistingEntryAnno(
			task.ctx,
			registry.StrainInvOnto,
			registry.StrainInvTag,
		),
		IOE.Map[error](func(
			existing O.Option[*anno.TaggedAnnotation],
		) inStockTask {
			return inStockExistingLens.Set(existing)(task)
		}),
		IOE.Chain(applyInStockTask),
	)
}

var applyInStockTask = P.Fold(
	removeInStockAnno,
	ensureInStockAnno,
)(isInStockDesired)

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
		IOE.OrElse(recoverNotFoundCharList),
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
