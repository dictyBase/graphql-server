package resolver

import (
	"context"
	"strings"

	E "github.com/IBM/fp-go/v2/either"
	fperrors "github.com/IBM/fp-go/v2/errors"
	F "github.com/IBM/fp-go/v2/function"
	IO "github.com/IBM/fp-go/v2/io"
	IOE "github.com/IBM/fp-go/v2/ioeither"
	L "github.com/IBM/fp-go/v2/optics/lens"
	O "github.com/IBM/fp-go/v2/option"
	P "github.com/IBM/fp-go/v2/predicate"
	S "github.com/IBM/fp-go/v2/string"
	T "github.com/IBM/fp-go/v2/tuple"
	ioeutils "github.com/dictyBase/fp-go-loom/ioeitherutils"
	MO "github.com/dictyBase/fp-go-loom/matchopt"
	anno "github.com/dictyBase/go-genproto/dictybaseapis/annotation"
	pb "github.com/dictyBase/go-genproto/dictybaseapis/stock"
	"github.com/dictyBase/go-genproto/dictybaseapis/user"
	"github.com/dictyBase/graphql-server/internal/graphql/errorutils"
	"github.com/dictyBase/graphql-server/internal/graphql/models"
	"github.com/dictyBase/graphql-server/internal/graphql/resolver/stock"
	"github.com/dictyBase/graphql-server/internal/graphql/resolverutils"
	"github.com/dictyBase/graphql-server/internal/registry"
	"github.com/sirupsen/logrus"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

const phenotypeResourceType = "phenotype"

// addStrainPhenotypeState carries the dependencies, inputs, resolved tag IDs,
// and backend responses of one AddStrainPhenotype mutation run.
type addStrainPhenotypeState struct {
	ctx             context.Context
	annoClient      anno.TaggedAnnotationServiceClient
	stockClient     pb.StockServiceClient
	logger          *logrus.Entry
	strainID        string
	input           models.AddStrainPhenotypeInput
	strain          *pb.Strain
	createdBy       string
	phenotypeTermID string
	envTermID       string
	assayTermID     string
	request         *anno.NewPhenotype
	group           *anno.TaggedAnnotationGroup
}

// tagLookupQuery holds the ontology and raw tag string of one ontology term
// resolution step.
type tagLookupQuery struct {
	ctx        context.Context
	annoClient anno.TaggedAnnotationServiceClient
	ontology   string
	name       string
	tag        *anno.AnnotationTag
}

var (
	nilStrainModel *models.Strain

	addPhenoCtxLens = L.MakeLens(
		func(s addStrainPhenotypeState) context.Context { return s.ctx },
		func(
			s addStrainPhenotypeState,
			v context.Context,
		) addStrainPhenotypeState {
			s.ctx = v
			return s
		},
	)
	addPhenoAnnoClientLens = L.MakeLens(
		func(s addStrainPhenotypeState) anno.TaggedAnnotationServiceClient {
			return s.annoClient
		},
		func(
			s addStrainPhenotypeState,
			v anno.TaggedAnnotationServiceClient,
		) addStrainPhenotypeState {
			s.annoClient = v
			return s
		},
	)
	addPhenoStockClientLens = L.MakeLens(
		func(s addStrainPhenotypeState) pb.StockServiceClient {
			return s.stockClient
		},
		func(
			s addStrainPhenotypeState,
			v pb.StockServiceClient,
		) addStrainPhenotypeState {
			s.stockClient = v
			return s
		},
	)
	addPhenoLoggerLens = L.MakeLens(
		func(s addStrainPhenotypeState) *logrus.Entry { return s.logger },
		func(
			s addStrainPhenotypeState,
			v *logrus.Entry,
		) addStrainPhenotypeState {
			s.logger = v
			return s
		},
	)
	addPhenoStrainIDLens = L.MakeLens(
		func(s addStrainPhenotypeState) string { return s.strainID },
		func(
			s addStrainPhenotypeState,
			v string,
		) addStrainPhenotypeState {
			s.strainID = v
			return s
		},
	)
	addPhenoInputLens = L.MakeLens(
		func(s addStrainPhenotypeState) models.AddStrainPhenotypeInput {
			return s.input
		},
		func(
			s addStrainPhenotypeState,
			v models.AddStrainPhenotypeInput,
		) addStrainPhenotypeState {
			s.input = v
			return s
		},
	)
	addPhenoStrainLens = L.MakeLens(
		func(s addStrainPhenotypeState) *pb.Strain { return s.strain },
		func(
			s addStrainPhenotypeState,
			v *pb.Strain,
		) addStrainPhenotypeState {
			s.strain = v
			return s
		},
	)
	addPhenoCreatedByLens = L.MakeLens(
		func(s addStrainPhenotypeState) string { return s.createdBy },
		func(
			s addStrainPhenotypeState,
			v string,
		) addStrainPhenotypeState {
			s.createdBy = v
			return s
		},
	)
	addPhenoTermIDLens = L.MakeLens(
		func(s addStrainPhenotypeState) string { return s.phenotypeTermID },
		func(
			s addStrainPhenotypeState,
			v string,
		) addStrainPhenotypeState {
			s.phenotypeTermID = v
			return s
		},
	)
	addPhenoEnvTermIDLens = L.MakeLens(
		func(s addStrainPhenotypeState) string { return s.envTermID },
		func(
			s addStrainPhenotypeState,
			v string,
		) addStrainPhenotypeState {
			s.envTermID = v
			return s
		},
	)
	addPhenoAssayTermIDLens = L.MakeLens(
		func(s addStrainPhenotypeState) string { return s.assayTermID },
		func(
			s addStrainPhenotypeState,
			v string,
		) addStrainPhenotypeState {
			s.assayTermID = v
			return s
		},
	)
	addPhenoRequestLens = L.MakeLens(
		func(s addStrainPhenotypeState) *anno.NewPhenotype { return s.request },
		func(
			s addStrainPhenotypeState,
			v *anno.NewPhenotype,
		) addStrainPhenotypeState {
			s.request = v
			return s
		},
	)
	addPhenoGroupLens = L.MakeLens(
		func(s addStrainPhenotypeState) *anno.TaggedAnnotationGroup {
			return s.group
		},
		func(
			s addStrainPhenotypeState,
			v *anno.TaggedAnnotationGroup,
		) addStrainPhenotypeState {
			s.group = v
			return s
		},
	)

	inputPhenotypeLens = L.MakeLens(
		func(in models.AddStrainPhenotypeInput) string { return in.Phenotype },
		func(
			in models.AddStrainPhenotypeInput,
			v string,
		) models.AddStrainPhenotypeInput {
			in.Phenotype = v
			return in
		},
	)
	inputEnvLens = L.MakeLens(
		func(in models.AddStrainPhenotypeInput) *string {
			return in.Environment
		},
		func(
			in models.AddStrainPhenotypeInput,
			v *string,
		) models.AddStrainPhenotypeInput {
			in.Environment = v
			return in
		},
	)
	inputAssayLens = L.MakeLens(
		func(in models.AddStrainPhenotypeInput) *string { return in.Assay },
		func(
			in models.AddStrainPhenotypeInput,
			v *string,
		) models.AddStrainPhenotypeInput {
			in.Assay = v
			return in
		},
	)
	inputPubLens = L.MakeLens(
		func(in models.AddStrainPhenotypeInput) string {
			return in.Publication
		},
		func(
			in models.AddStrainPhenotypeInput,
			v string,
		) models.AddStrainPhenotypeInput {
			in.Publication = v
			return in
		},
	)
	inputNotesLens = L.MakeLens(
		func(in models.AddStrainPhenotypeInput) *string { return in.Notes },
		func(
			in models.AddStrainPhenotypeInput,
			v *string,
		) models.AddStrainPhenotypeInput {
			in.Notes = v
			return in
		},
	)

	statePhenotypeInputLens = F.Pipe1(
		addPhenoInputLens,
		L.Compose[addStrainPhenotypeState](inputPhenotypeLens),
	)
	stateEnvInputLens = F.Pipe1(
		addPhenoInputLens,
		L.Compose[addStrainPhenotypeState](inputEnvLens),
	)
	stateAssayInputLens = F.Pipe1(
		addPhenoInputLens,
		L.Compose[addStrainPhenotypeState](inputAssayLens),
	)
	statePubInputLens = F.Pipe1(
		addPhenoInputLens,
		L.Compose[addStrainPhenotypeState](inputPubLens),
	)
	stateNotesInputLens = F.Pipe1(
		addPhenoInputLens,
		L.Compose[addStrainPhenotypeState](inputNotesLens),
	)

	tagLookupCtxLens = L.MakeLens(
		func(q tagLookupQuery) context.Context { return q.ctx },
		func(q tagLookupQuery, v context.Context) tagLookupQuery {
			q.ctx = v
			return q
		},
	)
	tagLookupClientLens = L.MakeLens(
		func(q tagLookupQuery) anno.TaggedAnnotationServiceClient {
			return q.annoClient
		},
		func(
			q tagLookupQuery,
			v anno.TaggedAnnotationServiceClient,
		) tagLookupQuery {
			q.annoClient = v
			return q
		},
	)
	tagLookupOntologyLens = L.MakeLens(
		func(q tagLookupQuery) string { return q.ontology },
		func(q tagLookupQuery, v string) tagLookupQuery {
			q.ontology = v
			return q
		},
	)
	tagLookupNameLens = L.MakeLens(
		func(q tagLookupQuery) string { return q.name },
		func(q tagLookupQuery, v string) tagLookupQuery {
			q.name = v
			return q
		},
	)
	tagLookupTagLens = L.MakeLens(
		func(q tagLookupQuery) *anno.AnnotationTag { return q.tag },
		func(q tagLookupQuery, v *anno.AnnotationTag) tagLookupQuery {
			q.tag = v
			return q
		},
	)

	tagRequestNameLens = L.MakeLensRef(
		func(r *anno.TagRequest) string { return r.Name },
		func(r *anno.TagRequest, v string) *anno.TagRequest {
			r.Name = v
			return r
		},
	)
	tagRequestOntologyLens = L.MakeLensRef(
		func(r *anno.TagRequest) string { return r.Ontology },
		func(r *anno.TagRequest, v string) *anno.TagRequest {
			r.Ontology = v
			return r
		},
	)

	newPhenoDataLens = L.MakeLensRef(
		func(r *anno.NewPhenotype) *anno.NewPhenotype_Data { return r.Data },
		func(
			r *anno.NewPhenotype,
			v *anno.NewPhenotype_Data,
		) *anno.NewPhenotype {
			r.Data = v
			return r
		},
	)
	newPhenoDataTypeLens = L.MakeLensRef(
		func(d *anno.NewPhenotype_Data) string { return d.Type },
		func(d *anno.NewPhenotype_Data, v string) *anno.NewPhenotype_Data {
			d.Type = v
			return d
		},
	)
	newPhenoDataAttrsLens = L.MakeLensRef(
		func(d *anno.NewPhenotype_Data) *anno.NewPhenotypeAttributes {
			return d.Attributes
		},
		func(
			d *anno.NewPhenotype_Data,
			v *anno.NewPhenotypeAttributes,
		) *anno.NewPhenotype_Data {
			d.Attributes = v
			return d
		},
	)
	newPhenoAttrEntryIDLens = L.MakeLensRef(
		func(a *anno.NewPhenotypeAttributes) string { return a.EntryId },
		func(
			a *anno.NewPhenotypeAttributes,
			v string,
		) *anno.NewPhenotypeAttributes {
			a.EntryId = v
			return a
		},
	)
	newPhenoAttrPhenotypeLens = L.MakeLensRef(
		func(a *anno.NewPhenotypeAttributes) string { return a.Phenotype },
		func(
			a *anno.NewPhenotypeAttributes,
			v string,
		) *anno.NewPhenotypeAttributes {
			a.Phenotype = v
			return a
		},
	)
	newPhenoAttrPubmedIDLens = L.MakeLensRef(
		func(a *anno.NewPhenotypeAttributes) string { return a.PubmedId },
		func(
			a *anno.NewPhenotypeAttributes,
			v string,
		) *anno.NewPhenotypeAttributes {
			a.PubmedId = v
			return a
		},
	)
	newPhenoAttrEnvLens = L.MakeLensRef(
		func(a *anno.NewPhenotypeAttributes) string { return a.Environment },
		func(
			a *anno.NewPhenotypeAttributes,
			v string,
		) *anno.NewPhenotypeAttributes {
			a.Environment = v
			return a
		},
	)
	newPhenoAttrAssayLens = L.MakeLensRef(
		func(a *anno.NewPhenotypeAttributes) string { return a.Assay },
		func(
			a *anno.NewPhenotypeAttributes,
			v string,
		) *anno.NewPhenotypeAttributes {
			a.Assay = v
			return a
		},
	)
	newPhenoAttrNoteLens = L.MakeLensRef(
		func(a *anno.NewPhenotypeAttributes) string { return a.Note },
		func(
			a *anno.NewPhenotypeAttributes,
			v string,
		) *anno.NewPhenotypeAttributes {
			a.Note = v
			return a
		},
	)
	newPhenoAttrCreatedByLens = L.MakeLensRef(
		func(a *anno.NewPhenotypeAttributes) string { return a.CreatedBy },
		func(
			a *anno.NewPhenotypeAttributes,
			v string,
		) *anno.NewPhenotypeAttributes {
			a.CreatedBy = v
			return a
		},
	)

	stockIDFieldLens = L.MakeLensRef(
		func(r *pb.StockId) string { return r.Id },
		func(r *pb.StockId, v string) *pb.StockId {
			r.Id = v
			return r
		},
	)

	isObsoleteAnnotationTag = F.Pipe1(
		(*anno.AnnotationTag).GetIsObsolete,
		P.ContraMap(tagLookupTagLens.Get),
	)
	isActiveAnnotationTag = P.Not(isObsoleteAnnotationTag)
	checkActiveTag        = E.FromPredicate(
		isActiveAnnotationTag,
		obsoleteAnnotationTagError,
	)

	isBlankLookupName = F.Pipe2(
		S.IsEmpty,
		P.ContraMap(strings.TrimSpace),
		P.ContraMap(tagLookupNameLens.Get),
	)
	resolveOptionalTagQuery = F.Pipe1(
		isBlankLookupName,
		P.Fold(
			resolveActiveTagID,
			F.Constant1[tagLookupQuery](IOE.Of[error]("")),
		),
	)

	derefTrimmedString = F.Flow3(
		O.FromNillable2[string],
		O.Map(strings.TrimSpace),
		O.GetOrElse(F.Constant("")),
	)

	strainAttrsFromState = F.Flow3(
		addPhenoStrainLens.Get,
		(*pb.Strain).GetData,
		(*pb.Strain_Data).GetAttributes,
	)
	strainUpdatedByOption = F.Flow4(
		strainAttrsFromState,
		(*pb.StrainAttributes).GetUpdatedBy,
		strings.TrimSpace,
		O.FromPredicate(S.IsNonEmpty),
	)
	strainCreatedByOption = F.Flow4(
		strainAttrsFromState,
		(*pb.StrainAttributes).GetCreatedBy,
		strings.TrimSpace,
		O.FromPredicate(S.IsNonEmpty),
	)
	fakeUserDefaultEmail = F.Pipe3(
		resolverutils.FakeUser(),
		(*user.User).GetData,
		(*user.UserData).GetAttributes,
		(*user.UserAttributes).GetEmail,
	)
	resolvePhenoCreatorEmail = MO.Match(
		fakeUserDefaultEmail,
		[]O.Kleisli[addStrainPhenotypeState, string]{
			strainUpdatedByOption,
			strainCreatedByOption,
		},
	)

	extractTagID = F.Flow2(
		tagLookupTagLens.Get,
		(*anno.AnnotationTag).GetId,
	)

	wrapGetStrainForPhenoErr = fperrors.OnError(
		"error in fetching strain for phenotype creation",
	)
	wrapCreatePhenoErr = fperrors.OnError(
		"error in creating strain phenotype",
	)
)

func obsoleteAnnotationTagError(q tagLookupQuery) error {
	return status.Errorf(
		codes.NotFound,
		"annotation tag %s is obsolete in ontology %s",
		tagLookupNameLens.Get(q),
		tagLookupOntologyLens.Get(q),
	)
}

func buildTagRequest(q tagLookupQuery) *anno.TagRequest {
	name := F.Pipe2(q, tagLookupNameLens.Get, strings.TrimSpace)
	onto := tagLookupOntologyLens.Get(q)
	return F.Pipe2(
		&anno.TagRequest{},
		tagRequestNameLens.Set(name),
		tagRequestOntologyLens.Set(onto),
	)
}

func fetchAnnotationTag(
	q tagLookupQuery,
) IOE.IOEither[error, *anno.AnnotationTag] {
	client := tagLookupClientLens.Get(q)
	ctx := tagLookupCtxLens.Get(q)
	req := buildTagRequest(q)
	return IOE.TryCatchError(func() (*anno.AnnotationTag, error) {
		return client.GetAnnotationTag(ctx, req)
	})
}

func resolveActiveTagID(q tagLookupQuery) IOE.IOEither[error, string] {
	return F.Pipe4(
		q,
		IOE.Of[error, tagLookupQuery],
		IOE.Bind(tagLookupTagLens.Set, fetchAnnotationTag),
		IOE.ChainEitherK(checkActiveTag),
		IOE.Map[error](extractTagID),
	)
}

func buildTagLookupQuery(
	s addStrainPhenotypeState,
	ontology, name string,
) tagLookupQuery {
	return F.Pipe4(
		tagLookupQuery{},
		tagLookupCtxLens.Set(addPhenoCtxLens.Get(s)),
		tagLookupClientLens.Set(addPhenoAnnoClientLens.Get(s)),
		tagLookupOntologyLens.Set(ontology),
		tagLookupNameLens.Set(name),
	)
}

func resolveRequiredPhenotypeTagID(
	s addStrainPhenotypeState,
) IOE.IOEither[error, string] {
	name := statePhenotypeInputLens.Get(s)
	query := buildTagLookupQuery(s, registry.PhenoOntology, name)
	return resolveActiveTagID(query)
}

func resolveOptionalEnvTagID(
	s addStrainPhenotypeState,
) IOE.IOEither[error, string] {
	name := F.Pipe2(s, stateEnvInputLens.Get, derefTrimmedString)
	query := buildTagLookupQuery(s, registry.EnvOntology, name)
	return resolveOptionalTagQuery(query)
}

func resolveOptionalAssayTagID(
	s addStrainPhenotypeState,
) IOE.IOEither[error, string] {
	name := F.Pipe2(s, stateAssayInputLens.Get, derefTrimmedString)
	query := buildTagLookupQuery(s, registry.AssayOntology, name)
	return resolveOptionalTagQuery(query)
}

func buildStockIDRequest(s addStrainPhenotypeState) *pb.StockId {
	id := addPhenoStrainIDLens.Get(s)
	return F.Pipe1(
		&pb.StockId{},
		stockIDFieldLens.Set(id),
	)
}

func fetchStrainForPhenotype(
	s addStrainPhenotypeState,
) IOE.IOEither[error, *pb.Strain] {
	client := addPhenoStockClientLens.Get(s)
	ctx := addPhenoCtxLens.Get(s)
	req := buildStockIDRequest(s)
	return F.Pipe1(
		IOE.TryCatchError(func() (*pb.Strain, error) {
			return client.GetStrain(ctx, req)
		}),
		IOE.MapLeft[*pb.Strain](wrapGetStrainForPhenoErr),
	)
}

func buildNewPhenotypeAttributes(
	s addStrainPhenotypeState,
) *anno.NewPhenotypeAttributes {
	entryID := addPhenoStrainIDLens.Get(s)
	phenotype := addPhenoTermIDLens.Get(s)
	pubmedID := F.Pipe2(s, statePubInputLens.Get, strings.TrimSpace)
	env := addPhenoEnvTermIDLens.Get(s)
	assay := addPhenoAssayTermIDLens.Get(s)
	note := F.Pipe2(s, stateNotesInputLens.Get, derefTrimmedString)
	createdBy := addPhenoCreatedByLens.Get(s)
	return F.Pipe7(
		&anno.NewPhenotypeAttributes{},
		newPhenoAttrEntryIDLens.Set(entryID),
		newPhenoAttrPhenotypeLens.Set(phenotype),
		newPhenoAttrPubmedIDLens.Set(pubmedID),
		newPhenoAttrEnvLens.Set(env),
		newPhenoAttrAssayLens.Set(assay),
		newPhenoAttrNoteLens.Set(note),
		newPhenoAttrCreatedByLens.Set(createdBy),
	)
}

func buildNewPhenotypeRequest(
	s addStrainPhenotypeState,
) *anno.NewPhenotype {
	attrs := buildNewPhenotypeAttributes(s)
	data := F.Pipe2(
		&anno.NewPhenotype_Data{},
		newPhenoDataTypeLens.Set(phenotypeResourceType),
		newPhenoDataAttrsLens.Set(attrs),
	)
	return F.Pipe1(
		&anno.NewPhenotype{},
		newPhenoDataLens.Set(data),
	)
}

func callCreatePhenotype(
	s addStrainPhenotypeState,
) IOE.IOEither[error, *anno.TaggedAnnotationGroup] {
	client := addPhenoAnnoClientLens.Get(s)
	ctx := addPhenoCtxLens.Get(s)
	req := addPhenoRequestLens.Get(s)
	return F.Pipe1(
		IOE.TryCatchError(func() (*anno.TaggedAnnotationGroup, error) {
			return client.CreatePhenotype(ctx, req)
		}),
		IOE.MapLeft[*anno.TaggedAnnotationGroup](wrapCreatePhenoErr),
	)
}

func convertCreatedPhenotypeStrain(s addStrainPhenotypeState) *models.Strain {
	strain := addPhenoStrainLens.Get(s)
	data := strain.GetData()
	return stock.ConvertToStrainModel(data.GetId(), data.GetAttributes())
}

func recordAddPhenotypeError(
	s addStrainPhenotypeState,
	err error,
) IOE.IOEither[error, IO.Void] {
	ctx := addPhenoCtxLens.Get(s)
	logger := addPhenoLoggerLens.Get(s)
	return F.Pipe1(
		IO.FromImpure(func() {
			errorutils.AddGQLError(ctx, err)
			logger.Error(err)
		}),
		IOE.FromIO[error, IO.Void],
	)
}

func logAddPhenotypeSuccess(s addStrainPhenotypeState) IO.IO[IO.Void] {
	logger := addPhenoLoggerLens.Get(s)
	strainID := addPhenoStrainIDLens.Get(s)
	groupID := addPhenoGroupLens.Get(s).GetGroupId()
	return IO.FromImpure(func() {
		logger.Debugf(
			"successfully added phenotype group %s to strain %s",
			groupID,
			strainID,
		)
	})
}

func onAddStrainPhenotypeError(err error) T.Tuple2[error, *models.Strain] {
	return T.MakeTuple2(err, nilStrainModel)
}

func onAddStrainPhenotypeSuccess(
	m *models.Strain,
) T.Tuple2[error, *models.Strain] {
	return T.MakeTuple2[error](nil, m)
}

func runAddStrainPhenotype(
	s addStrainPhenotypeState,
) T.Tuple2[error, *models.Strain] {
	return F.Pipe13(
		s,
		IOE.Of[error, addStrainPhenotypeState],
		IOE.Bind(addPhenoStrainLens.Set, fetchStrainForPhenotype),
		IOE.Let[error](addPhenoCreatedByLens.Set, resolvePhenoCreatorEmail),
		IOE.Bind(addPhenoTermIDLens.Set, resolveRequiredPhenotypeTagID),
		IOE.Bind(addPhenoEnvTermIDLens.Set, resolveOptionalEnvTagID),
		IOE.Bind(addPhenoAssayTermIDLens.Set, resolveOptionalAssayTagID),
		IOE.Let[error](addPhenoRequestLens.Set, buildNewPhenotypeRequest),
		IOE.Bind(addPhenoGroupLens.Set, callCreatePhenotype),
		IOE.ChainFirstIOK[error](logAddPhenotypeSuccess),
		IOE.Map[error](convertCreatedPhenotypeStrain),
		IOE.TapLeft[*models.Strain](F.Bind1st(recordAddPhenotypeError, s)),
		ioeutils.ToEither[error, *models.Strain],
		E.Fold(onAddStrainPhenotypeError, onAddStrainPhenotypeSuccess),
	)
}
