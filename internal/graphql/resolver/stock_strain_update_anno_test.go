package resolver

import (
	"context"
	"errors"
	"testing"

	anno "github.com/dictyBase/go-genproto/dictybaseapis/annotation"
	pb "github.com/dictyBase/go-genproto/dictybaseapis/stock"
	"github.com/dictyBase/graphql-server/internal/graphql/mocks"
	"github.com/dictyBase/graphql-server/internal/graphql/mocks/clients"
	"github.com/dictyBase/graphql-server/internal/graphql/models"
	"github.com/dictyBase/graphql-server/internal/registry"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/mock"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/types/known/emptypb"
)

type customUpdateStrainRegistry struct {
	*mocks.MockRegistry
	stockClient pb.StockServiceClient
	annoClient  anno.TaggedAnnotationServiceClient
}

func (r *customUpdateStrainRegistry) GetStockClient(
	_ string,
) pb.StockServiceClient {
	return r.stockClient
}

func (r *customUpdateStrainRegistry) GetAnnotationClient(
	_ string,
) anno.TaggedAnnotationServiceClient {
	return r.annoClient
}

func newUpdateStrainMutationResolver(
	annoClient anno.TaggedAnnotationServiceClient,
) *MutationResolver {
	return &MutationResolver{
		Registry: &customUpdateStrainRegistry{
			MockRegistry: &mocks.MockRegistry{},
			stockClient:  mocks.MockedStockClient(),
			annoClient:   annoClient,
		},
		Logger: mocks.TestLogger(),
	}
}

func strPtr(s string) *string { return &s }
func boolPtr(b bool) *bool    { return &b }

func existingAnno(id, ontology, tag, value string) *anno.TaggedAnnotation {
	return &anno.TaggedAnnotation{
		Data: &anno.TaggedAnnotation_Data{
			Type: "annotation",
			Id:   id,
			Attributes: &anno.TaggedAnnotationAttributes{
				EntryId:  "DBS123456",
				Ontology: ontology,
				Tag:      tag,
				Value:    value,
			},
		},
	}
}

func TestUpdateStrainAnnotationsOmittedFieldsDoNothing(t *testing.T) {
	t.Parallel()
	annoClient := new(clients.TaggedAnnotationServiceClient)
	m := newUpdateStrainMutationResolver(annoClient)

	_, err := m.UpdateStrain(context.Background(), "DBS123456", &models.UpdateStrainInput{
		UpdatedBy: "curator@dictybase.org",
		Summary:   strPtr("only summary"),
	})
	assert.NoError(t, err)
	annoClient.AssertNotCalled(t, "GetEntryAnnotation", mock.Anything, mock.Anything)
	annoClient.AssertNotCalled(t, "ListAnnotations", mock.Anything, mock.Anything)
	annoClient.AssertNotCalled(t, "CreateAnnotation", mock.Anything, mock.Anything)
	annoClient.AssertNotCalled(t, "UpdateAnnotation", mock.Anything, mock.Anything)
	annoClient.AssertNotCalled(t, "DeleteAnnotation", mock.Anything, mock.Anything)
}

func TestUpdateStrainAnnotationsCreateWhenMissing(t *testing.T) {
	t.Parallel()
	annoClient := new(clients.TaggedAnnotationServiceClient)
	notFound := status.Error(codes.NotFound, "not found")

	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.DictyAnnoOntology, Tag: registry.SysnameTag,
	}).Return(nil, notFound)
	annoClient.On("CreateAnnotation", mock.Anything, &anno.NewTaggedAnnotation{
		Data: &anno.NewTaggedAnnotation_Data{
			Type: "annotation",
			Attributes: &anno.NewTaggedAnnotationAttributes{
				Value:     "AX4-sys",
				CreatedBy: "curator@dictybase.org",
				EntryId:   "DBS123456",
				Ontology:  registry.DictyAnnoOntology,
				Tag:       registry.SysnameTag,
			},
		},
	}).Return(existingAnno("a1", registry.DictyAnnoOntology, registry.SysnameTag, "AX4-sys"), nil)

	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.DictyAnnoOntology, Tag: registry.MuttypeTag,
	}).Return(nil, notFound)
	annoClient.On("CreateAnnotation", mock.Anything, &anno.NewTaggedAnnotation{
		Data: &anno.NewTaggedAnnotation_Data{
			Type: "annotation",
			Attributes: &anno.NewTaggedAnnotationAttributes{
				Value:     "insertion",
				CreatedBy: "curator@dictybase.org",
				EntryId:   "DBS123456",
				Ontology:  registry.DictyAnnoOntology,
				Tag:       registry.MuttypeTag,
			},
		},
	}).Return(existingAnno("a2", registry.DictyAnnoOntology, registry.MuttypeTag, "insertion"), nil)

	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.MutagenesisOntology, Tag: registry.MutmethodTag,
	}).Return(nil, notFound)
	annoClient.On("CreateAnnotation", mock.Anything, &anno.NewTaggedAnnotation{
		Data: &anno.NewTaggedAnnotation_Data{
			Type: "annotation",
			Attributes: &anno.NewTaggedAnnotationAttributes{
				Value:     "REMI",
				CreatedBy: "curator@dictybase.org",
				EntryId:   "DBS123456",
				Ontology:  registry.MutagenesisOntology,
				Tag:       registry.MutmethodTag,
			},
		},
	}).Return(existingAnno("a3", registry.MutagenesisOntology, registry.MutmethodTag, "REMI"), nil)

	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.DictyAnnoOntology, Tag: registry.GenoTag,
	}).Return(nil, notFound)
	annoClient.On("CreateAnnotation", mock.Anything, &anno.NewTaggedAnnotation{
		Data: &anno.NewTaggedAnnotation_Data{
			Type: "annotation",
			Attributes: &anno.NewTaggedAnnotationAttributes{
				Value:     "axeA1,axeB1",
				CreatedBy: "curator@dictybase.org",
				EntryId:   "DBS123456",
				Ontology:  registry.DictyAnnoOntology,
				Tag:       registry.GenoTag,
			},
		},
	}).Return(existingAnno("a4", registry.DictyAnnoOntology, registry.GenoTag, "axeA1,axeB1"), nil)

	annoClient.On("ListAnnotations", mock.Anything, &anno.ListParameters{
		Limit:  100,
		Filter: "entry_id===DBS123456;ontology===dicty_strain_characteristics",
	}).Return(nil, notFound)
	annoClient.On("CreateAnnotation", mock.Anything, &anno.NewTaggedAnnotation{
		Data: &anno.NewTaggedAnnotation_Data{
			Type: "annotation",
			Attributes: &anno.NewTaggedAnnotationAttributes{
				Value:     registry.EmptyValue,
				CreatedBy: "curator@dictybase.org",
				EntryId:   "DBS123456",
				Ontology:  registry.StrainCharOnto,
				Tag:       "axenic",
			},
		},
	}).Return(existingAnno("a5", registry.StrainCharOnto, "axenic", registry.EmptyValue), nil)

	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.StrainInvOnto, Tag: registry.StrainInvTag,
	}).Return(nil, notFound)
	annoClient.On("CreateAnnotation", mock.Anything, &anno.NewTaggedAnnotation{
		Data: &anno.NewTaggedAnnotation_Data{
			Type: "annotation",
			Attributes: &anno.NewTaggedAnnotationAttributes{
				Value:     registry.StrainInvTag,
				CreatedBy: "curator@dictybase.org",
				EntryId:   "DBS123456",
				Ontology:  registry.StrainInvOnto,
				Tag:       registry.StrainInvTag,
			},
		},
	}).Return(existingAnno("a6", registry.StrainInvOnto, registry.StrainInvTag, registry.StrainInvTag), nil)

	m := newUpdateStrainMutationResolver(annoClient)
	_, err := m.UpdateStrain(context.Background(), "DBS123456", &models.UpdateStrainInput{
		UpdatedBy:           "curator@dictybase.org",
		SystematicName:      strPtr("AX4-sys"),
		GeneticModification: strPtr("insertion"),
		MutagenesisMethod:   strPtr("REMI"),
		Genotypes:           []string{"axeA1,axeB1"},
		Characteristics:     []string{"axenic"},
		InStock:             boolPtr(true),
	})
	assert.NoError(t, err)
	annoClient.AssertExpectations(t)
}

func TestUpdateStrainAnnotationsUpdateAndClear(t *testing.T) {
	t.Parallel()
	annoClient := new(clients.TaggedAnnotationServiceClient)

	// Update systematic_name
	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.DictyAnnoOntology, Tag: registry.SysnameTag,
	}).Return(existingAnno("sys-1", registry.DictyAnnoOntology, registry.SysnameTag, "old-sys"), nil)
	annoClient.On("UpdateAnnotation", mock.Anything, &anno.TaggedAnnotationUpdate{
		Data: &anno.TaggedAnnotationUpdate_Data{
			Type: "annotation",
			Id:   "sys-1",
			Attributes: &anno.TaggedAnnotationUpdateAttributes{
				Value:         "new-sys",
				EditableValue: "new-sys",
				CreatedBy:     "curator@dictybase.org",
			},
		},
	}).Return(existingAnno("sys-2", registry.DictyAnnoOntology, registry.SysnameTag, "new-sys"), nil)

	// Clear genetic_modification
	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.DictyAnnoOntology, Tag: registry.MuttypeTag,
	}).Return(existingAnno("gm-1", registry.DictyAnnoOntology, registry.MuttypeTag, "deletion"), nil)
	annoClient.On("DeleteAnnotation", mock.Anything, &anno.DeleteAnnotationRequest{
		Id: "gm-1", Purge: false,
	}).Return(&emptypb.Empty{}, nil)

	// Unchanged mutagenesis_method -> no write
	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.MutagenesisOntology, Tag: registry.MutmethodTag,
	}).Return(existingAnno("mm-1", registry.MutagenesisOntology, registry.MutmethodTag, "REMI"), nil)

	// Clear genotypes with empty slice
	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.DictyAnnoOntology, Tag: registry.GenoTag,
	}).Return(existingAnno("geno-1", registry.DictyAnnoOntology, registry.GenoTag, "axeA1"), nil)
	annoClient.On("DeleteAnnotation", mock.Anything, &anno.DeleteAnnotationRequest{
		Id: "geno-1", Purge: false,
	}).Return(&emptypb.Empty{}, nil)

	// Diff characteristics: keep "axenic", remove "null mutant", add "non-axenic"
	annoClient.On("ListAnnotations", mock.Anything, &anno.ListParameters{
		Limit:  100,
		Filter: "entry_id===DBS123456;ontology===dicty_strain_characteristics",
	}).Return(&anno.TaggedAnnotationCollection{
		Data: []*anno.TaggedAnnotationCollection_Data{
			{
				Id:         "ch-1",
				Attributes: &anno.TaggedAnnotationAttributes{Tag: "axenic"},
			},
			{
				Id:         "ch-2",
				Attributes: &anno.TaggedAnnotationAttributes{Tag: "null mutant"},
			},
		},
	}, nil)
	annoClient.On("DeleteAnnotation", mock.Anything, &anno.DeleteAnnotationRequest{
		Id: "ch-2", Purge: false,
	}).Return(&emptypb.Empty{}, nil)
	annoClient.On("CreateAnnotation", mock.Anything, &anno.NewTaggedAnnotation{
		Data: &anno.NewTaggedAnnotation_Data{
			Type: "annotation",
			Attributes: &anno.NewTaggedAnnotationAttributes{
				Value:     registry.EmptyValue,
				CreatedBy: "curator@dictybase.org",
				EntryId:   "DBS123456",
				Ontology:  registry.StrainCharOnto,
				Tag:       "non-axenic",
			},
		},
	}).Return(existingAnno("ch-3", registry.StrainCharOnto, "non-axenic", registry.EmptyValue), nil)

	// Set in_stock to false -> delete inventory annotation
	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.StrainInvOnto, Tag: registry.StrainInvTag,
	}).Return(existingAnno("inv-1", registry.StrainInvOnto, registry.StrainInvTag, registry.StrainInvTag), nil)
	annoClient.On("DeleteAnnotation", mock.Anything, &anno.DeleteAnnotationRequest{
		Id: "inv-1", Purge: false,
	}).Return(&emptypb.Empty{}, nil)

	m := newUpdateStrainMutationResolver(annoClient)
	_, err := m.UpdateStrain(context.Background(), "DBS123456", &models.UpdateStrainInput{
		UpdatedBy:           "curator@dictybase.org",
		SystematicName:      strPtr("new-sys"),
		GeneticModification: strPtr(""),
		MutagenesisMethod:   strPtr("REMI"),
		Genotypes:           []string{},
		Characteristics:     []string{"axenic", "non-axenic"},
		InStock:             boolPtr(false),
	})
	assert.NoError(t, err)
	annoClient.AssertExpectations(t)
}

func TestUpdateStrainAnnotationsPropagatesErrors(t *testing.T) {
	t.Parallel()
	annoClient := new(clients.TaggedAnnotationServiceClient)
	annoClient.On("GetEntryAnnotation", mock.Anything, &anno.EntryAnnotationRequest{
		EntryId: "DBS123456", Ontology: registry.DictyAnnoOntology, Tag: registry.SysnameTag,
	}).Return(nil, errors.New("db unavailable"))

	m := newUpdateStrainMutationResolver(annoClient)
	res, err := m.UpdateStrain(context.Background(), "DBS123456", &models.UpdateStrainInput{
		UpdatedBy:      "curator@dictybase.org",
		SystematicName: strPtr("AX4-sys"),
	})
	assert.Error(t, err)
	assert.Nil(t, res)
	annoClient.AssertExpectations(t)
}
