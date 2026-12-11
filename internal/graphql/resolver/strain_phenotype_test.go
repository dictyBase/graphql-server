package resolver

import (
	"context"
	"errors"
	"testing"

	"github.com/dictyBase/fp-go-loom/loomcheck"
	"github.com/dictyBase/fp-go-loom/pipelinecheck"
	anno "github.com/dictyBase/go-genproto/dictybaseapis/annotation"
	pb "github.com/dictyBase/go-genproto/dictybaseapis/stock"
	"github.com/dictyBase/graphql-server/internal/graphql/mocks"
	"github.com/dictyBase/graphql-server/internal/graphql/mocks/clients"
	"github.com/dictyBase/graphql-server/internal/graphql/models"
	"github.com/dictyBase/graphql-server/internal/registry"
	"github.com/stretchr/testify/mock"
	"github.com/stretchr/testify/require"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/types/known/timestamppb"
)

func TestStrainPhenotypePipelineCheck(t *testing.T) {
	t.Parallel()
	cfg := pipelinecheck.Config{
		Roots: []string{"strain_phenotype_fp.go"},
		IsEntrypoint: func(name string) bool {
			return name == "runAddStrainPhenotype"
		},
		RequirePointFreeSeed:      true,
		RequirePointFreeBranching: true,
		RequireTrivialDelegate:    true,
	}
	pipelinecheck.Require(t, cfg)
	pipelinecheck.RequireNoNonRawTryCatchCallback(t, cfg)
	pipelinecheck.RequireNoIfErrInTryCatch(t, cfg)
	pipelinecheck.RequireBareIf(t, cfg)
	pipelinecheck.RequireTrivialDelegate(t, cfg)
	pipelinecheck.RequireNoImperativeLoop(t, cfg)
	pipelinecheck.RequireNoImperativeBranch(t, cfg)
	pipelinecheck.RequireNoDirectApply(t, cfg)
	pipelinecheck.RequireNoPopulatedStruct(t, cfg)
	pipelinecheck.RequireNoLocalPipeClosure(t, cfg)
	pipelinecheck.RequireNoRedundantFold(t, cfg)
	pipelinecheck.RequireSafePrintf(t, cfg)
	pipelinecheck.RequireNoHandRolledFileJoinInArrayMap(t, cfg)
}

func TestStrainPhenotypeLoomCheck(t *testing.T) {
	t.Parallel()
	loomcheck.Require(t, loomcheck.Config{
		Roots:               []string{"strain_phenotype_fp.go"},
		StrictAllPredicates: true,
	})
}

func TestAddStrainPhenotypeFullInput(t *testing.T) {
	t.Parallel()
	req := require.New(t)

	annoClient := new(clients.TaggedAnnotationServiceClient)
	stockClient := mocks.MockedStockClient()

	annoClient.EXPECT().
		GetAnnotationTag(
			mock.Anything,
			&anno.TagRequest{
				Name:     "delayed culmination",
				Ontology: registry.PhenoOntology,
			},
		).
		Return(&anno.AnnotationTag{
			Id:         "DDPHENO_0001192",
			Name:       "delayed culmination",
			Ontology:   registry.PhenoOntology,
			IsObsolete: false,
		}, nil)

	annoClient.EXPECT().
		GetAnnotationTag(
			mock.Anything,
			&anno.TagRequest{
				Name:     "in the presence of 8-Br-cAMP",
				Ontology: registry.EnvOntology,
			},
		).
		Return(&anno.AnnotationTag{
			Id:         "DDENVIR_0000016",
			Name:       "in the presence of 8-Br-cAMP",
			Ontology:   registry.EnvOntology,
			IsObsolete: false,
		}, nil)

	annoClient.EXPECT().
		GetAnnotationTag(
			mock.Anything,
			&anno.TagRequest{
				Name:     "confocal microscopy",
				Ontology: registry.AssayOntology,
			},
		).
		Return(&anno.AnnotationTag{
			Id:         "DDASSAY_0000047",
			Name:       "confocal microscopy",
			Ontology:   registry.AssayOntology,
			IsObsolete: false,
		}, nil)

	annoClient.EXPECT().
		CreatePhenotype(
			mock.Anything,
			mock.MatchedBy(func(in *anno.NewPhenotype) bool {
				attrs := in.GetData().GetAttributes()
				return in.GetData().GetType() == "phenotype" &&
					attrs.GetEntryId() == "DBS123456" &&
					attrs.GetPhenotype() == "DDPHENO_0001192" &&
					attrs.GetPubmedId() == "17659086" &&
					attrs.GetEnvironment() == "DDENVIR_0000016" &&
					attrs.GetAssay() == "DDASSAY_0000047" &&
					attrs.GetNote() == "only during starvation" &&
					attrs.GetCreatedBy() == "curator@dictybase.org"
			}),
		).
		Return(&anno.TaggedAnnotationGroup{
			GroupId:   "grp-1",
			CreatedAt: timestamppb.Now(),
			UpdatedAt: timestamppb.Now(),
		}, nil)

	reg := &phenotypeClientRegistry{
		MockRegistry: &mocks.MockRegistry{},
		annoClient:   annoClient,
		stockClient:  stockClient,
	}
	mrs := &MutationResolver{Registry: reg, Logger: mocks.TestLogger()}

	env := "in the presence of 8-Br-cAMP"
	assay := "confocal microscopy"
	note := "  only during starvation  "
	strain, err := mrs.AddStrainPhenotype(
		context.Background(),
		"DBS123456",
		models.AddStrainPhenotypeInput{
			CreatedBy:   " curator@dictybase.org ",
			Phenotype:   "delayed culmination",
			Environment: &env,
			Assay:       &assay,
			Publication: " 17659086 ",
			Notes:       &note,
		},
	)
	req.NoError(err)
	req.NotNil(strain)
	req.Equal("DBS123456", strain.ID)
	req.Equal(mocks.MockStrainAttributes.Label, strain.Label)
	annoClient.AssertExpectations(t)
}

func TestAddStrainPhenotypeMinimalInput(t *testing.T) {
	t.Parallel()
	req := require.New(t)

	annoClient := new(clients.TaggedAnnotationServiceClient)
	stockClient := mocks.MockedStockClient()

	annoClient.EXPECT().
		GetAnnotationTag(
			mock.Anything,
			&anno.TagRequest{
				Name:     "DDPHENO_0001192",
				Ontology: registry.PhenoOntology,
			},
		).
		Return(&anno.AnnotationTag{
			Id:         "DDPHENO_0001192",
			Name:       "delayed culmination",
			Ontology:   registry.PhenoOntology,
			IsObsolete: false,
		}, nil)

	annoClient.EXPECT().
		CreatePhenotype(
			mock.Anything,
			mock.MatchedBy(func(in *anno.NewPhenotype) bool {
				attrs := in.GetData().GetAttributes()
				return attrs.GetEntryId() == "DBS123456" &&
					attrs.GetPhenotype() == "DDPHENO_0001192" &&
					attrs.GetPubmedId() == "17659086" &&
					attrs.GetEnvironment() == "" &&
					attrs.GetAssay() == "" &&
					attrs.GetNote() == "" &&
					attrs.GetCreatedBy() == "curator@dictybase.org"
			}),
		).
		Return(&anno.TaggedAnnotationGroup{GroupId: "grp-min"}, nil)

	reg := &phenotypeClientRegistry{
		MockRegistry: &mocks.MockRegistry{},
		annoClient:   annoClient,
		stockClient:  stockClient,
	}
	mrs := &MutationResolver{Registry: reg, Logger: mocks.TestLogger()}

	emptyStr := "   "
	strain, err := mrs.AddStrainPhenotype(
		context.Background(),
		"DBS123456",
		models.AddStrainPhenotypeInput{
			CreatedBy:   "curator@dictybase.org",
			Phenotype:   "DDPHENO_0001192",
			Environment: &emptyStr,
			Assay:       nil,
			Publication: "17659086",
			Notes:       &emptyStr,
		},
	)
	req.NoError(err)
	req.NotNil(strain)
	req.Equal("DBS123456", strain.ID)
	annoClient.AssertExpectations(t)
}

func TestAddStrainPhenotypeRejectsObsoleteTerm(t *testing.T) {
	t.Parallel()
	req := require.New(t)

	annoClient := new(clients.TaggedAnnotationServiceClient)
	stockClient := mocks.MockedStockClient()

	annoClient.EXPECT().
		GetAnnotationTag(
			mock.Anything,
			&anno.TagRequest{
				Name:     "obsolete term",
				Ontology: registry.PhenoOntology,
			},
		).
		Return(&anno.AnnotationTag{
			Id:         "DDPHENO_0001198",
			Name:       "obsolete term",
			Ontology:   registry.PhenoOntology,
			IsObsolete: true,
		}, nil)

	reg := &phenotypeClientRegistry{
		MockRegistry: &mocks.MockRegistry{},
		annoClient:   annoClient,
		stockClient:  stockClient,
	}
	mrs := &MutationResolver{Registry: reg, Logger: mocks.TestLogger()}

	strain, err := mrs.AddStrainPhenotype(
		context.Background(),
		"DBS123456",
		models.AddStrainPhenotypeInput{
			CreatedBy:   "curator@dictybase.org",
			Phenotype:   "obsolete term",
			Publication: "17659086",
		},
	)
	req.Error(err)
	req.Nil(strain)
	req.Equal(codes.NotFound, status.Code(err))
	req.ErrorContains(err, "is obsolete in ontology")
	annoClient.AssertExpectations(t)
}

func TestAddStrainPhenotypeGetStrainError(t *testing.T) {
	t.Parallel()
	req := require.New(t)

	annoClient := new(clients.TaggedAnnotationServiceClient)
	stockClient := new(clients.StockServiceClient)
	stockClient.EXPECT().
		GetStrain(mock.Anything, &pb.StockId{Id: "DBS9999999"}).
		Return(nil, status.Error(codes.NotFound, "strain not found"))

	reg := &phenotypeClientRegistry{
		MockRegistry: &mocks.MockRegistry{},
		annoClient:   annoClient,
		stockClient:  stockClient,
	}
	mrs := &MutationResolver{Registry: reg, Logger: mocks.TestLogger()}

	strain, err := mrs.AddStrainPhenotype(
		context.Background(),
		"DBS9999999",
		models.AddStrainPhenotypeInput{
			CreatedBy:   "curator@dictybase.org",
			Phenotype:   "delayed culmination",
			Publication: "17659086",
		},
	)
	req.Error(err)
	req.Nil(strain)
	req.ErrorContains(err, "error in fetching strain for phenotype creation")
	stockClient.AssertExpectations(t)
}

func TestAddStrainPhenotypeCreatePhenotypeError(t *testing.T) {
	t.Parallel()
	req := require.New(t)

	annoClient := new(clients.TaggedAnnotationServiceClient)
	stockClient := mocks.MockedStockClient()

	annoClient.EXPECT().
		GetAnnotationTag(
			mock.Anything,
			&anno.TagRequest{
				Name:     "delayed culmination",
				Ontology: registry.PhenoOntology,
			},
		).
		Return(&anno.AnnotationTag{
			Id:         "DDPHENO_0001192",
			Name:       "delayed culmination",
			Ontology:   registry.PhenoOntology,
			IsObsolete: false,
		}, nil)

	annoClient.EXPECT().
		CreatePhenotype(mock.Anything, mock.AnythingOfType("*annotation.NewPhenotype")).
		Return(nil, errors.New("phenotype already exists"))

	reg := &phenotypeClientRegistry{
		MockRegistry: &mocks.MockRegistry{},
		annoClient:   annoClient,
		stockClient:  stockClient,
	}
	mrs := &MutationResolver{Registry: reg, Logger: mocks.TestLogger()}

	strain, err := mrs.AddStrainPhenotype(
		context.Background(),
		"DBS123456",
		models.AddStrainPhenotypeInput{
			CreatedBy:   "curator@dictybase.org",
			Phenotype:   "delayed culmination",
			Publication: "17659086",
		},
	)
	req.Error(err)
	req.Nil(strain)
	req.ErrorContains(err, "error in creating strain phenotype")
	annoClient.AssertExpectations(t)
}
