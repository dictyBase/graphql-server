import { type GraphQLResponseResolver, type RequestHandlerOptions } from 'msw';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends {
    [key: string]: unknown;
}> = {
    [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
    [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
    [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<T extends {
    [key: string]: unknown;
}, K extends keyof T> = {
    [_ in K]?: never;
};
export type Incremental<T> = T | {
    [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never;
};
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
    ID: {
        input: string;
        output: string;
    };
    String: {
        input: string;
        output: string;
    };
    Boolean: {
        input: boolean;
        output: boolean;
    };
    Int: {
        input: number;
        output: number;
    };
    Float: {
        input: number;
        output: number;
    };
    StringSet: {
        input: Set<string>;
        output: Set<string>;
    };
    Timestamp: {
        input: any;
        output: any;
    };
    /** The `Upload` scalar type represents a multipart file upload. */
    Upload: {
        input: File;
        output: File;
    };
};
export type AddStrainPhenotypeInput = {
    assay?: InputMaybe<Scalars['String']['input']>;
    created_by: Scalars['String']['input'];
    environment?: InputMaybe<Scalars['String']['input']>;
    notes?: InputMaybe<Scalars['String']['input']>;
    phenotype: Scalars['String']['input'];
    publication: Scalars['String']['input'];
};
export type Auth = {
    __typename?: 'Auth';
    identity: Identity;
    token: Scalars['String']['output'];
    user: User;
};
export type Author = {
    __typename?: 'Author';
    first_name?: Maybe<Scalars['String']['output']>;
    initials?: Maybe<Scalars['String']['output']>;
    last_name: Scalars['String']['output'];
    rank?: Maybe<Scalars['String']['output']>;
};
export type BasePublication = {
    abstract: Scalars['String']['output'];
    authors: Array<Author>;
    doi?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    issn?: Maybe<Scalars['String']['output']>;
    issue?: Maybe<Scalars['String']['output']>;
    journal: Scalars['String']['output'];
    pages?: Maybe<Scalars['String']['output']>;
    pub_date?: Maybe<Scalars['Timestamp']['output']>;
    pub_type: Scalars['String']['output'];
    source: Scalars['String']['output'];
    status?: Maybe<Scalars['String']['output']>;
    title: Scalars['String']['output'];
    volume?: Maybe<Scalars['String']['output']>;
};
export type Citation = {
    __typename?: 'Citation';
    authors: Scalars['String']['output'];
    journal: Scalars['String']['output'];
    pubmed_id: Scalars['String']['output'];
    title: Scalars['String']['output'];
};
export type Content = {
    __typename?: 'Content';
    content: Scalars['String']['output'];
    created_at: Scalars['Timestamp']['output'];
    created_by: User;
    id: Scalars['ID']['output'];
    name: Scalars['String']['output'];
    namespace: Scalars['String']['output'];
    slug: Scalars['String']['output'];
    updated_at: Scalars['Timestamp']['output'];
    updated_by: User;
};
export type CreateContentInput = {
    content: Scalars['String']['input'];
    created_by: Scalars['String']['input'];
    name: Scalars['String']['input'];
    namespace: Scalars['String']['input'];
};
export type CreateGeneGeneralInfoInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    gene_product?: InputMaybe<Scalars['String']['input']>;
    name_description?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
    synonyms?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
    user: Scalars['String']['input'];
};
export type CreateOrderInput = {
    comments?: InputMaybe<Scalars['String']['input']>;
    consumer: Scalars['String']['input'];
    consumer_info?: InputMaybe<UserInfoInput>;
    courier: Scalars['String']['input'];
    courier_account: Scalars['String']['input'];
    items: Array<Scalars['String']['input']>;
    payer: Scalars['String']['input'];
    payer_info?: InputMaybe<UserInfoInput>;
    payment: Scalars['String']['input'];
    purchase_order_num?: InputMaybe<Scalars['String']['input']>;
    purchaser: Scalars['String']['input'];
    status: StatusEnum;
};
export type CreatePermissionInput = {
    description: Scalars['String']['input'];
    permission: Scalars['String']['input'];
    resource: Scalars['String']['input'];
};
export type CreatePlasmidInput = {
    created_by: Scalars['String']['input'];
    dbxrefs?: InputMaybe<Array<Scalars['String']['input']>>;
    depositor?: InputMaybe<Scalars['String']['input']>;
    editable_summary?: InputMaybe<Scalars['String']['input']>;
    genbank_accession?: InputMaybe<Scalars['String']['input']>;
    genes?: InputMaybe<Array<Scalars['String']['input']>>;
    image_map?: InputMaybe<Scalars['String']['input']>;
    in_stock: Scalars['Boolean']['input'];
    keywords?: InputMaybe<Array<Scalars['String']['input']>>;
    name: Scalars['String']['input'];
    publications?: InputMaybe<Array<Scalars['String']['input']>>;
    sequence?: InputMaybe<Scalars['String']['input']>;
    summary?: InputMaybe<Scalars['String']['input']>;
    updated_by: Scalars['String']['input'];
};
export type CreateRoleInput = {
    description: Scalars['String']['input'];
    role: Scalars['String']['input'];
};
export type CreateStrainInput = {
    characteristics?: InputMaybe<Array<Scalars['String']['input']>>;
    created_by: Scalars['String']['input'];
    dbxrefs?: InputMaybe<Array<Scalars['String']['input']>>;
    depositor?: InputMaybe<Scalars['String']['input']>;
    editable_summary?: InputMaybe<Scalars['String']['input']>;
    genes?: InputMaybe<Array<Scalars['String']['input']>>;
    genetic_modification?: InputMaybe<Scalars['String']['input']>;
    genotypes?: InputMaybe<Array<Scalars['String']['input']>>;
    in_stock: Scalars['Boolean']['input'];
    label: Scalars['String']['input'];
    mutagenesis_method?: InputMaybe<Scalars['String']['input']>;
    names?: InputMaybe<Array<Scalars['String']['input']>>;
    parent?: InputMaybe<Scalars['String']['input']>;
    phenotypes?: InputMaybe<Array<Scalars['String']['input']>>;
    plasmid?: InputMaybe<Scalars['String']['input']>;
    publications?: InputMaybe<Array<Scalars['String']['input']>>;
    species: Scalars['String']['input'];
    summary?: InputMaybe<Scalars['String']['input']>;
    systematic_name: Scalars['String']['input'];
    updated_by: Scalars['String']['input'];
};
export type CreateUserInput = {
    city?: InputMaybe<Scalars['String']['input']>;
    country?: InputMaybe<Scalars['String']['input']>;
    email: Scalars['String']['input'];
    first_address?: InputMaybe<Scalars['String']['input']>;
    first_name: Scalars['String']['input'];
    group_name?: InputMaybe<Scalars['String']['input']>;
    is_active: Scalars['Boolean']['input'];
    last_name: Scalars['String']['input'];
    organization?: InputMaybe<Scalars['String']['input']>;
    phone?: InputMaybe<Scalars['String']['input']>;
    second_address?: InputMaybe<Scalars['String']['input']>;
    state?: InputMaybe<Scalars['String']['input']>;
    zipcode?: InputMaybe<Scalars['String']['input']>;
};
export type DeleteContent = {
    __typename?: 'DeleteContent';
    success: Scalars['Boolean']['output'];
};
export type DeletePermission = {
    __typename?: 'DeletePermission';
    success: Scalars['Boolean']['output'];
};
export type DeleteRole = {
    __typename?: 'DeleteRole';
    success: Scalars['Boolean']['output'];
};
export type DeleteStock = {
    __typename?: 'DeleteStock';
    success: Scalars['Boolean']['output'];
};
export type DeleteStrainPhenotype = {
    __typename?: 'DeleteStrainPhenotype';
    success: Scalars['Boolean']['output'];
};
export type DeleteStrainPhenotypeInput = {
    assay?: InputMaybe<Scalars['String']['input']>;
    environment?: InputMaybe<Scalars['String']['input']>;
    notes?: InputMaybe<Scalars['String']['input']>;
    phenotype: Scalars['String']['input'];
    publication: Scalars['String']['input'];
};
export type DeleteUser = {
    __typename?: 'DeleteUser';
    success: Scalars['Boolean']['output'];
};
export type Download = {
    __typename?: 'Download';
    items: Array<DownloadItem>;
    title: Scalars['String']['output'];
};
export type DownloadItem = {
    __typename?: 'DownloadItem';
    title: Scalars['String']['output'];
    url: Scalars['String']['output'];
};
export type Extension = {
    __typename?: 'Extension';
    db: Scalars['String']['output'];
    id: Scalars['String']['output'];
    name: Scalars['String']['output'];
    relation: Scalars['String']['output'];
};
/** The `UploadFile` type, represents the request for uploading a image file with a certain payload. */
export type FileToUpload = {
    file: Scalars['Upload']['input'];
    id: Scalars['Int']['input'];
};
export type GoAnnotation = {
    __typename?: 'GOAnnotation';
    assigned_by: Scalars['String']['output'];
    date: Scalars['String']['output'];
    evidence_code: Scalars['String']['output'];
    extensions?: Maybe<Array<Extension>>;
    go_term: Scalars['String']['output'];
    id: Scalars['String']['output'];
    publication: Scalars['String']['output'];
    qualifier: Scalars['String']['output'];
    type: Scalars['String']['output'];
    with?: Maybe<Array<With>>;
};
export type Gene = {
    __typename?: 'Gene';
    id: Scalars['String']['output'];
    name: Scalars['String']['output'];
};
export type GeneGeneralInfo = {
    __typename?: 'GeneGeneralInfo';
    created_at?: Maybe<Scalars['Timestamp']['output']>;
    created_by?: Maybe<User>;
    description?: Maybe<Scalars['String']['output']>;
    gene_product?: Maybe<Scalars['String']['output']>;
    id: Scalars['String']['output'];
    name_description: Array<Maybe<Scalars['String']['output']>>;
    synonyms: Array<Maybe<Scalars['String']['output']>>;
    updated_at?: Maybe<Scalars['Timestamp']['output']>;
    updated_by?: Maybe<User>;
};
export type Identity = {
    __typename?: 'Identity';
    created_at: Scalars['Timestamp']['output'];
    id: Scalars['ID']['output'];
    identifier: Scalars['String']['output'];
    provider: Scalars['String']['output'];
    updated_at: Scalars['Timestamp']['output'];
    user_id: Scalars['ID']['output'];
};
/** The `ImageFile` type, represents the response of uploading an image file. */
export type ImageFile = {
    __typename?: 'ImageFile';
    url: Scalars['String']['output'];
};
export type LoginInput = {
    client_id: Scalars['String']['input'];
    code: Scalars['String']['input'];
    provider: Scalars['String']['input'];
    redirect_url: Scalars['String']['input'];
    scopes: Scalars['String']['input'];
    state: Scalars['String']['input'];
};
export type Logout = {
    __typename?: 'Logout';
    success: Scalars['Boolean']['output'];
};
export type Mutation = {
    __typename?: 'Mutation';
    addStrainPhenotype?: Maybe<Strain>;
    createContent?: Maybe<Content>;
    createGeneGeneralInfo?: Maybe<GeneGeneralInfo>;
    createOrder?: Maybe<Order>;
    createPermission?: Maybe<Permission>;
    createPlasmid?: Maybe<Plasmid>;
    createRole?: Maybe<Role>;
    createRolePermissionRelationship?: Maybe<Role>;
    createStrain?: Maybe<Strain>;
    createUser?: Maybe<User>;
    createUserRoleRelationship?: Maybe<User>;
    deleteContent?: Maybe<DeleteContent>;
    deletePermission?: Maybe<DeletePermission>;
    deleteRole?: Maybe<DeleteRole>;
    deleteStock?: Maybe<DeleteStock>;
    deleteStrainPhenotype: DeleteStrainPhenotype;
    deleteUser?: Maybe<DeleteUser>;
    login?: Maybe<Auth>;
    logout?: Maybe<Logout>;
    updateContent?: Maybe<Content>;
    updateGeneGeneralInfo?: Maybe<GeneGeneralInfo>;
    updateOrder?: Maybe<Order>;
    updatePermission?: Maybe<Permission>;
    updatePlasmid?: Maybe<Plasmid>;
    updateRole?: Maybe<Role>;
    updateStrain?: Maybe<Strain>;
    updateStrainPhenotype?: Maybe<Strain>;
    updateUser?: Maybe<User>;
    uploadFile: ImageFile;
};
export type MutationAddStrainPhenotypeArgs = {
    input: AddStrainPhenotypeInput;
    strainId: Scalars['ID']['input'];
};
export type MutationCreateContentArgs = {
    input?: InputMaybe<CreateContentInput>;
};
export type MutationCreateGeneGeneralInfoArgs = {
    id: Scalars['ID']['input'];
    input: CreateGeneGeneralInfoInput;
};
export type MutationCreateOrderArgs = {
    input?: InputMaybe<CreateOrderInput>;
};
export type MutationCreatePermissionArgs = {
    input?: InputMaybe<CreatePermissionInput>;
};
export type MutationCreatePlasmidArgs = {
    input?: InputMaybe<CreatePlasmidInput>;
};
export type MutationCreateRoleArgs = {
    input?: InputMaybe<CreateRoleInput>;
};
export type MutationCreateRolePermissionRelationshipArgs = {
    permissionId: Scalars['ID']['input'];
    roleId: Scalars['ID']['input'];
};
export type MutationCreateStrainArgs = {
    input?: InputMaybe<CreateStrainInput>;
};
export type MutationCreateUserArgs = {
    input?: InputMaybe<CreateUserInput>;
};
export type MutationCreateUserRoleRelationshipArgs = {
    roleId: Scalars['ID']['input'];
    userId: Scalars['ID']['input'];
};
export type MutationDeleteContentArgs = {
    id: Scalars['ID']['input'];
};
export type MutationDeletePermissionArgs = {
    id: Scalars['ID']['input'];
};
export type MutationDeleteRoleArgs = {
    id: Scalars['ID']['input'];
};
export type MutationDeleteStockArgs = {
    id: Scalars['ID']['input'];
};
export type MutationDeleteStrainPhenotypeArgs = {
    input: DeleteStrainPhenotypeInput;
    strainId: Scalars['ID']['input'];
};
export type MutationDeleteUserArgs = {
    id: Scalars['ID']['input'];
};
export type MutationLoginArgs = {
    input?: InputMaybe<LoginInput>;
};
export type MutationUpdateContentArgs = {
    input?: InputMaybe<UpdateContentInput>;
};
export type MutationUpdateGeneGeneralInfoArgs = {
    id: Scalars['ID']['input'];
    input: UpdateGeneGeneralInfoInput;
};
export type MutationUpdateOrderArgs = {
    id: Scalars['ID']['input'];
    input?: InputMaybe<UpdateOrderInput>;
};
export type MutationUpdatePermissionArgs = {
    id: Scalars['ID']['input'];
    input?: InputMaybe<UpdatePermissionInput>;
};
export type MutationUpdatePlasmidArgs = {
    id: Scalars['ID']['input'];
    input?: InputMaybe<UpdatePlasmidInput>;
};
export type MutationUpdateRoleArgs = {
    id: Scalars['ID']['input'];
    input?: InputMaybe<UpdateRoleInput>;
};
export type MutationUpdateStrainArgs = {
    id: Scalars['ID']['input'];
    input?: InputMaybe<UpdateStrainInput>;
};
export type MutationUpdateStrainPhenotypeArgs = {
    payload: UpdateStrainPhenotypePayloadInput;
    strainId: Scalars['ID']['input'];
    target: UpdateStrainPhenotypeTargetInput;
};
export type MutationUpdateUserArgs = {
    id: Scalars['ID']['input'];
    input?: InputMaybe<UpdateUserInput>;
};
export type MutationUploadFileArgs = {
    file: Scalars['Upload']['input'];
};
export type NumberOfPublicationsWithGene = {
    __typename?: 'NumberOfPublicationsWithGene';
    num_pubs: Scalars['Int']['output'];
    publications: Array<PublicationWithGene>;
};
export type Order = {
    __typename?: 'Order';
    comments?: Maybe<Scalars['String']['output']>;
    consumer?: Maybe<User>;
    consumer_info?: Maybe<UserInfo>;
    courier?: Maybe<Scalars['String']['output']>;
    courier_account?: Maybe<Scalars['String']['output']>;
    created_at: Scalars['Timestamp']['output'];
    id: Scalars['ID']['output'];
    items?: Maybe<Array<Stock>>;
    payer?: Maybe<User>;
    payer_info?: Maybe<UserInfo>;
    payment?: Maybe<Scalars['String']['output']>;
    purchase_order_num?: Maybe<Scalars['String']['output']>;
    purchaser?: Maybe<User>;
    status?: Maybe<StatusEnum>;
    updated_at: Scalars['Timestamp']['output'];
};
export type OrderListWithCursor = {
    __typename?: 'OrderListWithCursor';
    limit?: Maybe<Scalars['Int']['output']>;
    nextCursor: Scalars['Int']['output'];
    orders: Array<Order>;
    previousCursor: Scalars['Int']['output'];
    totalCount: Scalars['Int']['output'];
};
export type Organism = {
    __typename?: 'Organism';
    citations: Array<Citation>;
    downloads: Array<Download>;
    scientific_name: Scalars['String']['output'];
    taxon_id: Scalars['String']['output'];
};
export type Permission = {
    __typename?: 'Permission';
    created_at: Scalars['Timestamp']['output'];
    description: Scalars['String']['output'];
    id: Scalars['ID']['output'];
    permission: Scalars['String']['output'];
    resource?: Maybe<Scalars['String']['output']>;
    updated_at: Scalars['Timestamp']['output'];
};
export type Phenotype = {
    __typename?: 'Phenotype';
    assay?: Maybe<Scalars['String']['output']>;
    environment?: Maybe<Scalars['String']['output']>;
    note?: Maybe<Scalars['String']['output']>;
    phenotype: Scalars['String']['output'];
    publication?: Maybe<Publication>;
};
export type Plasmid = Stock & {
    __typename?: 'Plasmid';
    created_at: Scalars['Timestamp']['output'];
    created_by: User;
    dbxrefs?: Maybe<Array<Scalars['String']['output']>>;
    depositor: User;
    editable_summary?: Maybe<Scalars['String']['output']>;
    genbank_accession?: Maybe<Scalars['String']['output']>;
    genes?: Maybe<Array<Gene>>;
    id: Scalars['ID']['output'];
    image_map?: Maybe<Scalars['String']['output']>;
    in_stock: Scalars['Boolean']['output'];
    keywords?: Maybe<Array<Scalars['String']['output']>>;
    name: Scalars['String']['output'];
    publications?: Maybe<Array<Publication>>;
    sequence?: Maybe<Scalars['String']['output']>;
    summary?: Maybe<Scalars['String']['output']>;
    updated_at: Scalars['Timestamp']['output'];
    updated_by: User;
};
export type PlasmidListFilter = {
    id?: InputMaybe<Scalars['ID']['input']>;
    in_stock?: InputMaybe<Scalars['Boolean']['input']>;
    name?: InputMaybe<Scalars['String']['input']>;
    plasmid_type: PlasmidType;
    summary?: InputMaybe<Scalars['String']['input']>;
};
export type PlasmidListWithCursor = {
    __typename?: 'PlasmidListWithCursor';
    limit?: Maybe<Scalars['Int']['output']>;
    nextCursor: Scalars['Int']['output'];
    plasmids: Array<Plasmid>;
    previousCursor: Scalars['Int']['output'];
    totalCount: Scalars['Int']['output'];
};
export declare enum PlasmidType {
    All = "ALL",
    GoldenBraid = "GOLDEN_BRAID",
    Regular = "REGULAR"
}
export type Publication = BasePublication & {
    __typename?: 'Publication';
    abstract: Scalars['String']['output'];
    authors: Array<Author>;
    doi?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    issn?: Maybe<Scalars['String']['output']>;
    issue?: Maybe<Scalars['String']['output']>;
    journal: Scalars['String']['output'];
    pages?: Maybe<Scalars['String']['output']>;
    pub_date?: Maybe<Scalars['Timestamp']['output']>;
    pub_type: Scalars['String']['output'];
    source: Scalars['String']['output'];
    status?: Maybe<Scalars['String']['output']>;
    title: Scalars['String']['output'];
    volume?: Maybe<Scalars['String']['output']>;
};
export type PublicationWithGene = BasePublication & {
    __typename?: 'PublicationWithGene';
    abstract: Scalars['String']['output'];
    authors: Array<Author>;
    doi?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    issn?: Maybe<Scalars['String']['output']>;
    issue?: Maybe<Scalars['String']['output']>;
    journal: Scalars['String']['output'];
    pages?: Maybe<Scalars['String']['output']>;
    pub_date?: Maybe<Scalars['Timestamp']['output']>;
    pub_type: Scalars['String']['output'];
    related_genes: Array<Gene>;
    source: Scalars['String']['output'];
    status?: Maybe<Scalars['String']['output']>;
    title: Scalars['String']['output'];
    volume?: Maybe<Scalars['String']['output']>;
};
export type Query = {
    __typename?: 'Query';
    content?: Maybe<Content>;
    contentBySlug?: Maybe<Content>;
    geneGeneralInformation?: Maybe<GeneGeneralInfo>;
    geneOntologyAnnotation?: Maybe<Array<GoAnnotation>>;
    listContentByNamespace: Array<Content>;
    listOrders?: Maybe<OrderListWithCursor>;
    listOrganisms?: Maybe<Array<Organism>>;
    listPermissions?: Maybe<Array<Permission>>;
    listPhenotypeAssays: Array<Scalars['String']['output']>;
    listPhenotypeEnvironments: Array<Scalars['String']['output']>;
    listPhenotypes: Array<Scalars['String']['output']>;
    listPlasmids?: Maybe<PlasmidListWithCursor>;
    listPlasmidsWithAnnotation?: Maybe<PlasmidListWithCursor>;
    listPublicationsWithGene: Array<PublicationWithGene>;
    listRecentPlasmids?: Maybe<Array<Plasmid>>;
    listRecentPublications?: Maybe<Array<Publication>>;
    listRecentStrains?: Maybe<Array<Strain>>;
    listRoles?: Maybe<Array<Role>>;
    listStockSuggestions: StockSuggestionList;
    /**
     * Returns a cursor-paginated list of strains, optionally filtered by
     * StrainListFilter.
     *
     * **Deduplication and pagination contract**
     *
     * The resolver deduplicates strain records after fetching them from the backing
     * store. As a result, the number of items returned in a single page may be
     * strictly less than the requested `limit`, even when additional pages exist.
     * Do NOT treat `len(strains) < limit` as a signal that the last page has been
     * reached.
     *
     * Pagination termination MUST be determined solely by the `nextCursor` field
     * of the returned `StrainListWithCursor`:
     * - If `nextCursor` is non-zero, a subsequent page is available; pass its
     *   value as the `cursor` argument on the next request.
     * - If `nextCursor` is `0`, no further pages exist and iteration must stop.
     */
    listStrains?: Maybe<StrainListWithCursor>;
    listStrainsWithAnnotation?: Maybe<StrainListWithCursor>;
    listStrainsWithGene?: Maybe<Array<Strain>>;
    listUsers?: Maybe<UserList>;
    order?: Maybe<Order>;
    organism?: Maybe<Organism>;
    permission?: Maybe<Permission>;
    plasmid?: Maybe<Plasmid>;
    publication?: Maybe<Publication>;
    recentStockSearches: Array<RecentStockSearch>;
    role?: Maybe<Role>;
    searchPhenotypes: StockSearchResultList;
    searchStocks: StockSearchResultList;
    strain?: Maybe<Strain>;
    user?: Maybe<User>;
    userByEmail?: Maybe<User>;
};
export type QueryContentArgs = {
    id: Scalars['ID']['input'];
};
export type QueryContentBySlugArgs = {
    slug: Scalars['String']['input'];
};
export type QueryGeneGeneralInformationArgs = {
    gene: Scalars['String']['input'];
};
export type QueryGeneOntologyAnnotationArgs = {
    gene: Scalars['String']['input'];
};
export type QueryListContentByNamespaceArgs = {
    limit?: InputMaybe<Scalars['Int']['input']>;
    namespace: Scalars['String']['input'];
};
export type QueryListOrdersArgs = {
    cursor?: InputMaybe<Scalars['Int']['input']>;
    filter?: InputMaybe<Scalars['String']['input']>;
    limit?: InputMaybe<Scalars['Int']['input']>;
};
export type QueryListPhenotypeAssaysArgs = {
    search: Scalars['String']['input'];
};
export type QueryListPhenotypeEnvironmentsArgs = {
    search: Scalars['String']['input'];
};
export type QueryListPhenotypesArgs = {
    search: Scalars['String']['input'];
};
export type QueryListPlasmidsArgs = {
    cursor?: InputMaybe<Scalars['Int']['input']>;
    filter?: InputMaybe<PlasmidListFilter>;
    limit?: InputMaybe<Scalars['Int']['input']>;
};
export type QueryListPlasmidsWithAnnotationArgs = {
    annotation: Scalars['String']['input'];
    cursor?: InputMaybe<Scalars['Int']['input']>;
    limit?: InputMaybe<Scalars['Int']['input']>;
    type: Scalars['String']['input'];
};
export type QueryListPublicationsWithGeneArgs = {
    gene: Scalars['String']['input'];
};
export type QueryListRecentPlasmidsArgs = {
    limit: Scalars['Int']['input'];
};
export type QueryListRecentPublicationsArgs = {
    limit: Scalars['Int']['input'];
};
export type QueryListRecentStrainsArgs = {
    limit: Scalars['Int']['input'];
};
export type QueryListStockSuggestionsArgs = {
    entity?: InputMaybe<StockEntityType>;
    limit?: InputMaybe<Scalars['Int']['input']>;
    query: Scalars['String']['input'];
};
export type QueryListStrainsArgs = {
    cursor?: InputMaybe<Scalars['Int']['input']>;
    filter?: InputMaybe<StrainListFilter>;
    limit?: InputMaybe<Scalars['Int']['input']>;
};
export type QueryListStrainsWithAnnotationArgs = {
    annotation: Scalars['String']['input'];
    cursor?: InputMaybe<Scalars['Int']['input']>;
    limit?: InputMaybe<Scalars['Int']['input']>;
    type: Scalars['String']['input'];
};
export type QueryListStrainsWithGeneArgs = {
    gene: Scalars['String']['input'];
};
export type QueryListUsersArgs = {
    filter: Scalars['String']['input'];
    pagenum: Scalars['String']['input'];
    pagesize: Scalars['String']['input'];
};
export type QueryOrderArgs = {
    id: Scalars['ID']['input'];
};
export type QueryOrganismArgs = {
    taxon_id: Scalars['String']['input'];
};
export type QueryPermissionArgs = {
    id: Scalars['ID']['input'];
};
export type QueryPlasmidArgs = {
    id: Scalars['ID']['input'];
};
export type QueryPublicationArgs = {
    id: Scalars['ID']['input'];
};
export type QueryRecentStockSearchesArgs = {
    limit?: InputMaybe<Scalars['Int']['input']>;
};
export type QueryRoleArgs = {
    id: Scalars['ID']['input'];
};
export type QuerySearchPhenotypesArgs = {
    limit?: InputMaybe<Scalars['Int']['input']>;
    query: Scalars['String']['input'];
};
export type QuerySearchStocksArgs = {
    entity?: InputMaybe<StockEntityType>;
    limit?: InputMaybe<Scalars['Int']['input']>;
    query: Scalars['String']['input'];
};
export type QueryStrainArgs = {
    id: Scalars['ID']['input'];
};
export type QueryUserArgs = {
    id: Scalars['ID']['input'];
};
export type QueryUserByEmailArgs = {
    email: Scalars['String']['input'];
};
export type RecentStockSearch = {
    __typename?: 'RecentStockSearch';
    query: Scalars['String']['output'];
    searchedAt: Scalars['Timestamp']['output'];
};
export type Role = {
    __typename?: 'Role';
    created_at: Scalars['Timestamp']['output'];
    description: Scalars['String']['output'];
    id: Scalars['ID']['output'];
    permissions?: Maybe<Array<Permission>>;
    role: Scalars['String']['output'];
    updated_at: Scalars['Timestamp']['output'];
};
export declare enum StatusEnum {
    Cancelled = "CANCELLED",
    Growing = "GROWING",
    InPreparation = "IN_PREPARATION",
    Shipped = "SHIPPED"
}
export type Stock = {
    created_at: Scalars['Timestamp']['output'];
    created_by: User;
    dbxrefs?: Maybe<Array<Scalars['String']['output']>>;
    depositor: User;
    editable_summary?: Maybe<Scalars['String']['output']>;
    genes?: Maybe<Array<Gene>>;
    id: Scalars['ID']['output'];
    in_stock: Scalars['Boolean']['output'];
    publications?: Maybe<Array<Publication>>;
    summary?: Maybe<Scalars['String']['output']>;
    updated_at: Scalars['Timestamp']['output'];
    updated_by: User;
};
export declare enum StockEntityType {
    All = "ALL",
    Plasmid = "PLASMID",
    Strain = "STRAIN"
}
export declare enum StockSearchFieldEnum {
    Assay = "ASSAY",
    Characteristic = "CHARACTERISTIC",
    Dbxrefs = "DBXREFS",
    Depositor = "DEPOSITOR",
    Environment = "ENVIRONMENT",
    Genes = "GENES",
    GeneticModification = "GENETIC_MODIFICATION",
    Genotype = "GENOTYPE",
    Label = "LABEL",
    MutagenesisMethod = "MUTAGENESIS_METHOD",
    Name = "NAME",
    Names = "NAMES",
    Phenotype = "PHENOTYPE",
    Plasmid = "PLASMID",
    PublicNote = "PUBLIC_NOTE",
    Species = "SPECIES",
    StockId = "STOCK_ID",
    Summary = "SUMMARY",
    Synonym = "SYNONYM",
    SystematicName = "SYSTEMATIC_NAME",
    TermComment = "TERM_COMMENT",
    TermDefinition = "TERM_DEFINITION",
    TermLabel = "TERM_LABEL",
    TermSynonym = "TERM_SYNONYM"
}
export type StockSearchResult = {
    __typename?: 'StockSearchResult';
    display_text: Scalars['String']['output'];
    entity: StockEntityType;
    field: StockSearchFieldEnum;
    id: Scalars['ID']['output'];
    in_stock: Scalars['Boolean']['output'];
    score: Scalars['Float']['output'];
    stock_label: Scalars['String']['output'];
    stock_type: Scalars['String']['output'];
    summary: Scalars['String']['output'];
};
export type StockSearchResultList = {
    __typename?: 'StockSearchResultList';
    limit?: Maybe<Scalars['Int']['output']>;
    results: Array<StockSearchResult>;
    totalCount: Scalars['Int']['output'];
};
export type StockSuggestion = {
    __typename?: 'StockSuggestion';
    display_text: Scalars['String']['output'];
    entity: StockEntityType;
    field: StockSearchFieldEnum;
    id: Scalars['ID']['output'];
    score: Scalars['Float']['output'];
};
export type StockSuggestionList = {
    __typename?: 'StockSuggestionList';
    limit?: Maybe<Scalars['Int']['output']>;
    suggestions: Array<StockSuggestion>;
    totalCount: Scalars['Int']['output'];
};
export type Strain = Stock & {
    __typename?: 'Strain';
    characteristics?: Maybe<Array<Scalars['String']['output']>>;
    created_at: Scalars['Timestamp']['output'];
    created_by: User;
    dbxrefs?: Maybe<Array<Scalars['String']['output']>>;
    depositor: User;
    editable_summary?: Maybe<Scalars['String']['output']>;
    genes?: Maybe<Array<Gene>>;
    genetic_modification?: Maybe<Scalars['String']['output']>;
    genotypes?: Maybe<Array<Scalars['String']['output']>>;
    id: Scalars['ID']['output'];
    in_stock: Scalars['Boolean']['output'];
    label: Scalars['String']['output'];
    mutagenesis_method?: Maybe<Scalars['String']['output']>;
    names?: Maybe<Array<Scalars['String']['output']>>;
    parent?: Maybe<Strain>;
    phenotypes?: Maybe<Array<Phenotype>>;
    plasmid?: Maybe<Scalars['String']['output']>;
    publications?: Maybe<Array<Publication>>;
    species: Scalars['String']['output'];
    summary?: Maybe<Scalars['String']['output']>;
    systematic_name: Scalars['String']['output'];
    updated_at: Scalars['Timestamp']['output'];
    updated_by: User;
};
export type StrainListFilter = {
    id?: InputMaybe<Scalars['ID']['input']>;
    in_stock?: InputMaybe<Scalars['Boolean']['input']>;
    label?: InputMaybe<Scalars['String']['input']>;
    strain_type: StrainType;
    summary?: InputMaybe<Scalars['String']['input']>;
};
export type StrainListWithCursor = {
    __typename?: 'StrainListWithCursor';
    limit?: Maybe<Scalars['Int']['output']>;
    nextCursor: Scalars['Int']['output'];
    previousCursor: Scalars['Int']['output'];
    strains: Array<Strain>;
    totalCount: Scalars['Int']['output'];
};
export declare enum StrainType {
    All = "ALL",
    Bacterial = "BACTERIAL",
    Gwdi = "GWDI",
    Regular = "REGULAR"
}
export type UpdateContentInput = {
    content: Scalars['String']['input'];
    id: Scalars['ID']['input'];
    updated_by: Scalars['String']['input'];
};
export type UpdateGeneGeneralInfoInput = {
    description?: InputMaybe<Scalars['String']['input']>;
    gene_product?: InputMaybe<Scalars['String']['input']>;
    name_description?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
    synonyms?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
    user: Scalars['String']['input'];
};
export type UpdateOrderInput = {
    comments?: InputMaybe<Scalars['String']['input']>;
    courier?: InputMaybe<Scalars['String']['input']>;
    courier_account?: InputMaybe<Scalars['String']['input']>;
    items?: InputMaybe<Array<Scalars['String']['input']>>;
    payment?: InputMaybe<Scalars['String']['input']>;
    purchase_order_num?: InputMaybe<Scalars['String']['input']>;
    status?: InputMaybe<StatusEnum>;
};
export type UpdatePermissionInput = {
    description: Scalars['String']['input'];
    permission: Scalars['String']['input'];
    resource: Scalars['String']['input'];
};
export type UpdatePlasmidInput = {
    dbxrefs?: InputMaybe<Array<Scalars['String']['input']>>;
    depositor?: InputMaybe<Scalars['String']['input']>;
    editable_summary?: InputMaybe<Scalars['String']['input']>;
    genbank_accession?: InputMaybe<Scalars['String']['input']>;
    genes?: InputMaybe<Array<Scalars['String']['input']>>;
    image_map?: InputMaybe<Scalars['String']['input']>;
    in_stock?: InputMaybe<Scalars['Boolean']['input']>;
    keywords?: InputMaybe<Array<Scalars['String']['input']>>;
    name?: InputMaybe<Scalars['String']['input']>;
    publications?: InputMaybe<Array<Scalars['String']['input']>>;
    sequence?: InputMaybe<Scalars['String']['input']>;
    summary?: InputMaybe<Scalars['String']['input']>;
    updated_by: Scalars['String']['input'];
};
export type UpdateRoleInput = {
    description: Scalars['String']['input'];
    role: Scalars['String']['input'];
};
export type UpdateStrainInput = {
    characteristics?: InputMaybe<Array<Scalars['String']['input']>>;
    dbxrefs?: InputMaybe<Array<Scalars['String']['input']>>;
    depositor?: InputMaybe<Scalars['String']['input']>;
    editable_summary?: InputMaybe<Scalars['String']['input']>;
    genes?: InputMaybe<Array<Scalars['String']['input']>>;
    genetic_modification?: InputMaybe<Scalars['String']['input']>;
    genotypes?: InputMaybe<Array<Scalars['String']['input']>>;
    in_stock?: InputMaybe<Scalars['Boolean']['input']>;
    label?: InputMaybe<Scalars['String']['input']>;
    mutagenesis_method?: InputMaybe<Scalars['String']['input']>;
    names?: InputMaybe<Array<Scalars['String']['input']>>;
    parent?: InputMaybe<Scalars['String']['input']>;
    phenotypes?: InputMaybe<Array<Scalars['String']['input']>>;
    plasmid?: InputMaybe<Scalars['String']['input']>;
    publications?: InputMaybe<Array<Scalars['String']['input']>>;
    species?: InputMaybe<Scalars['String']['input']>;
    summary?: InputMaybe<Scalars['String']['input']>;
    systematic_name?: InputMaybe<Scalars['String']['input']>;
    updated_by: Scalars['String']['input'];
};
export type UpdateStrainPhenotypePayloadInput = {
    assay?: InputMaybe<Scalars['String']['input']>;
    environment?: InputMaybe<Scalars['String']['input']>;
    notes?: InputMaybe<Scalars['String']['input']>;
    phenotype?: InputMaybe<Scalars['String']['input']>;
    publication?: InputMaybe<Scalars['String']['input']>;
};
export type UpdateStrainPhenotypeTargetInput = {
    assay?: InputMaybe<Scalars['String']['input']>;
    environment?: InputMaybe<Scalars['String']['input']>;
    notes?: InputMaybe<Scalars['String']['input']>;
    phenotype: Scalars['String']['input'];
    publication: Scalars['String']['input'];
};
export type UpdateUserInput = {
    city?: InputMaybe<Scalars['String']['input']>;
    country?: InputMaybe<Scalars['String']['input']>;
    first_address?: InputMaybe<Scalars['String']['input']>;
    first_name?: InputMaybe<Scalars['String']['input']>;
    group_name?: InputMaybe<Scalars['String']['input']>;
    is_active?: InputMaybe<Scalars['Boolean']['input']>;
    last_name?: InputMaybe<Scalars['String']['input']>;
    organization?: InputMaybe<Scalars['String']['input']>;
    phone?: InputMaybe<Scalars['String']['input']>;
    second_address?: InputMaybe<Scalars['String']['input']>;
    state?: InputMaybe<Scalars['String']['input']>;
    zipcode?: InputMaybe<Scalars['String']['input']>;
};
export type User = {
    __typename?: 'User';
    city?: Maybe<Scalars['String']['output']>;
    country?: Maybe<Scalars['String']['output']>;
    created_at: Scalars['Timestamp']['output'];
    email: Scalars['String']['output'];
    first_address?: Maybe<Scalars['String']['output']>;
    first_name: Scalars['String']['output'];
    group_name?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    is_active: Scalars['Boolean']['output'];
    last_name: Scalars['String']['output'];
    organization?: Maybe<Scalars['String']['output']>;
    phone?: Maybe<Scalars['String']['output']>;
    roles?: Maybe<Array<Role>>;
    second_address?: Maybe<Scalars['String']['output']>;
    state?: Maybe<Scalars['String']['output']>;
    updated_at: Scalars['Timestamp']['output'];
    zipcode?: Maybe<Scalars['String']['output']>;
};
export type UserInfo = {
    __typename?: 'UserInfo';
    city?: Maybe<Scalars['String']['output']>;
    country?: Maybe<Scalars['String']['output']>;
    first_address?: Maybe<Scalars['String']['output']>;
    first_name?: Maybe<Scalars['String']['output']>;
    last_name?: Maybe<Scalars['String']['output']>;
    organization?: Maybe<Scalars['String']['output']>;
    phone?: Maybe<Scalars['String']['output']>;
    second_address?: Maybe<Scalars['String']['output']>;
    state?: Maybe<Scalars['String']['output']>;
    zipcode?: Maybe<Scalars['String']['output']>;
};
export type UserInfoInput = {
    city?: InputMaybe<Scalars['String']['input']>;
    country?: InputMaybe<Scalars['String']['input']>;
    first_address?: InputMaybe<Scalars['String']['input']>;
    first_name?: InputMaybe<Scalars['String']['input']>;
    last_name?: InputMaybe<Scalars['String']['input']>;
    organization?: InputMaybe<Scalars['String']['input']>;
    phone?: InputMaybe<Scalars['String']['input']>;
    second_address?: InputMaybe<Scalars['String']['input']>;
    state?: InputMaybe<Scalars['String']['input']>;
    zipcode?: InputMaybe<Scalars['String']['input']>;
};
export type UserList = {
    __typename?: 'UserList';
    pageNum?: Maybe<Scalars['String']['output']>;
    pageSize?: Maybe<Scalars['String']['output']>;
    totalCount: Scalars['Int']['output'];
    users: Array<User>;
};
export type With = {
    __typename?: 'With';
    db: Scalars['String']['output'];
    id: Scalars['String']['output'];
    name: Scalars['String']['output'];
};
export type LoginMutationVariables = Exact<{
    input: LoginInput;
}>;
export type LoginMutation = {
    __typename?: 'Mutation';
    login?: {
        __typename?: 'Auth';
        token: string;
        user: {
            __typename?: 'User';
            id: string;
            email: string;
            first_name: string;
            last_name: string;
            roles?: Array<{
                __typename?: 'Role';
                role: string;
                permissions?: Array<{
                    __typename?: 'Permission';
                    permission: string;
                    resource?: string | null;
                }> | null;
            }> | null;
        };
        identity: {
            __typename?: 'Identity';
            provider: string;
        };
    } | null;
};
export type LogoutMutationVariables = Exact<{
    [key: string]: never;
}>;
export type LogoutMutation = {
    __typename?: 'Mutation';
    logout?: {
        __typename?: 'Logout';
        success: boolean;
    } | null;
};
export type CreateContentMutationVariables = Exact<{
    input: CreateContentInput;
}>;
export type CreateContentMutation = {
    __typename?: 'Mutation';
    createContent?: {
        __typename?: 'Content';
        name: string;
        content: string;
        namespace: string;
        created_by: {
            __typename?: 'User';
            id: string;
        };
    } | null;
};
export type UpdateContentMutationVariables = Exact<{
    input: UpdateContentInput;
}>;
export type UpdateContentMutation = {
    __typename?: 'Mutation';
    updateContent?: {
        __typename?: 'Content';
        id: string;
        content: string;
        updated_by: {
            __typename?: 'User';
            id: string;
        };
    } | null;
};
export type DeleteContentMutationVariables = Exact<{
    id: Scalars['ID']['input'];
}>;
export type DeleteContentMutation = {
    __typename?: 'Mutation';
    deleteContent?: {
        __typename?: 'DeleteContent';
        success: boolean;
    } | null;
};
export type CreateGeneGeneralInfoMutationVariables = Exact<{
    id: Scalars['ID']['input'];
    input: CreateGeneGeneralInfoInput;
}>;
export type CreateGeneGeneralInfoMutation = {
    __typename?: 'Mutation';
    createGeneGeneralInfo?: {
        __typename?: 'GeneGeneralInfo';
        id: string;
        created_by?: {
            __typename?: 'User';
            id: string;
        } | null;
    } | null;
};
export type UpdateGeneGeneralInfoMutationVariables = Exact<{
    id: Scalars['ID']['input'];
    input: UpdateGeneGeneralInfoInput;
}>;
export type UpdateGeneGeneralInfoMutation = {
    __typename?: 'Mutation';
    updateGeneGeneralInfo?: {
        __typename?: 'GeneGeneralInfo';
        id: string;
        updated_by?: {
            __typename?: 'User';
            id: string;
        } | null;
    } | null;
};
export type CreateOrderMutationVariables = Exact<{
    input: CreateOrderInput;
}>;
export type CreateOrderMutation = {
    __typename?: 'Mutation';
    createOrder?: {
        __typename?: 'Order';
        id: string;
    } | null;
};
export type CreateStrainMutationVariables = Exact<{
    input: CreateStrainInput;
}>;
export type CreateStrainMutation = {
    __typename?: 'Mutation';
    createStrain?: {
        __typename?: 'Strain';
        id: string;
        created_by: {
            __typename?: 'User';
            id: string;
        };
    } | null;
};
export type UpdateStrainMutationVariables = Exact<{
    id: Scalars['ID']['input'];
    input: UpdateStrainInput;
}>;
export type UpdateStrainMutation = {
    __typename?: 'Mutation';
    updateStrain?: {
        __typename?: 'Strain';
        id: string;
        updated_by: {
            __typename?: 'User';
            id: string;
        };
    } | null;
};
export type AddStrainPhenotypeMutationVariables = Exact<{
    strainId: Scalars['ID']['input'];
    input: AddStrainPhenotypeInput;
}>;
export type AddStrainPhenotypeMutation = {
    __typename?: 'Mutation';
    addStrainPhenotype?: {
        __typename?: 'Strain';
        id: string;
        label: string;
        phenotypes?: Array<{
            __typename?: 'Phenotype';
            phenotype: string;
            note?: string | null;
            assay?: string | null;
            environment?: string | null;
            publication?: {
                __typename?: 'Publication';
                id: string;
                pub_date?: any | null;
                title: string;
                journal: string;
                volume?: string | null;
                pages?: string | null;
                authors: Array<{
                    __typename?: 'Author';
                    last_name: string;
                }>;
            } | null;
        }> | null;
    } | null;
};
export type UpdateStrainPhenotypeMutationVariables = Exact<{
    strainId: Scalars['ID']['input'];
    target: UpdateStrainPhenotypeTargetInput;
    payload: UpdateStrainPhenotypePayloadInput;
}>;
export type UpdateStrainPhenotypeMutation = {
    __typename?: 'Mutation';
    updateStrainPhenotype?: {
        __typename?: 'Strain';
        id: string;
        label: string;
        phenotypes?: Array<{
            __typename?: 'Phenotype';
            phenotype: string;
            environment?: string | null;
            assay?: string | null;
            note?: string | null;
            publication?: {
                __typename?: 'Publication';
                id: string;
                pub_date?: any | null;
                title: string;
                journal: string;
                volume?: string | null;
                pages?: string | null;
                authors: Array<{
                    __typename?: 'Author';
                    last_name: string;
                }>;
            } | null;
        }> | null;
    } | null;
};
export type UploadFileMutationVariables = Exact<{
    file: Scalars['Upload']['input'];
}>;
export type UploadFileMutation = {
    __typename?: 'Mutation';
    uploadFile: {
        __typename?: 'ImageFile';
        url: string;
    };
};
export type CreateUserMutationVariables = Exact<{
    input: CreateUserInput;
}>;
export type CreateUserMutation = {
    __typename?: 'Mutation';
    createUser?: {
        __typename?: 'User';
        id: string;
    } | null;
};
export type UpdateUserMutationVariables = Exact<{
    id: Scalars['ID']['input'];
    input: UpdateUserInput;
}>;
export type UpdateUserMutation = {
    __typename?: 'Mutation';
    updateUser?: {
        __typename?: 'User';
        id: string;
    } | null;
};
export type ListContentByNamespaceQueryVariables = Exact<{
    namespace: Scalars['String']['input'];
    limit?: InputMaybe<Scalars['Int']['input']>;
}>;
export type ListContentByNamespaceQuery = {
    __typename?: 'Query';
    listContentByNamespace: Array<{
        __typename?: 'Content';
        id: string;
        content: string;
        name: string;
        slug: string;
        created_at: any;
        updated_at: any;
        created_by: {
            __typename?: 'User';
            id: string;
            email: string;
            first_name: string;
            last_name: string;
        };
        updated_by: {
            __typename?: 'User';
            id: string;
            email: string;
            first_name: string;
            last_name: string;
        };
    }>;
};
export type ContentBySlugQueryVariables = Exact<{
    slug: Scalars['String']['input'];
}>;
export type ContentBySlugQuery = {
    __typename?: 'Query';
    contentBySlug?: {
        __typename?: 'Content';
        id: string;
        content: string;
        name: string;
        slug: string;
        created_at: any;
        updated_at: any;
        created_by: {
            __typename?: 'User';
            id: string;
            email: string;
            first_name: string;
            last_name: string;
        };
        updated_by: {
            __typename?: 'User';
            id: string;
            email: string;
            first_name: string;
            last_name: string;
        };
    } | null;
};
export type ContentQueryVariables = Exact<{
    id: Scalars['ID']['input'];
}>;
export type ContentQuery = {
    __typename?: 'Query';
    content?: {
        __typename?: 'Content';
        id: string;
        content: string;
        name: string;
        slug: string;
        namespace: string;
        created_at: any;
        updated_at: any;
        created_by: {
            __typename?: 'User';
            id: string;
            email: string;
            first_name: string;
            last_name: string;
        };
        updated_by: {
            __typename?: 'User';
            id: string;
            email: string;
            first_name: string;
            last_name: string;
        };
    } | null;
};
export type ListOrganismsQueryVariables = Exact<{
    [key: string]: never;
}>;
export type ListOrganismsQuery = {
    __typename?: 'Query';
    listOrganisms?: Array<{
        __typename?: 'Organism';
        taxon_id: string;
        scientific_name: string;
        citations: Array<{
            __typename?: 'Citation';
            title: string;
            authors: string;
            pubmed_id: string;
            journal: string;
        }>;
        downloads: Array<{
            __typename?: 'Download';
            title: string;
            items: Array<{
                __typename?: 'DownloadItem';
                title: string;
                url: string;
            }>;
        }>;
    }> | null;
};
export type GeneGeneralInformationSummaryQueryVariables = Exact<{
    gene: Scalars['String']['input'];
}>;
export type GeneGeneralInformationSummaryQuery = {
    __typename?: 'Query';
    geneGeneralInformation?: {
        __typename?: 'GeneGeneralInfo';
        id: string;
        name_description: Array<string | null>;
        gene_product?: string | null;
        synonyms: Array<string | null>;
        description?: string | null;
    } | null;
};
export type GeneOntologyAnnotationSummaryQueryVariables = Exact<{
    gene: Scalars['String']['input'];
}>;
export type GeneOntologyAnnotationSummaryQuery = {
    __typename?: 'Query';
    geneOntologyAnnotation?: Array<{
        __typename?: 'GOAnnotation';
        id: string;
        type: string;
        date: string;
        go_term: string;
        evidence_code: string;
        with?: Array<{
            __typename?: 'With';
            id: string;
            db: string;
            name: string;
        }> | null;
        extensions?: Array<{
            __typename?: 'Extension';
            id: string;
            db: string;
            relation: string;
            name: string;
        }> | null;
    }> | null;
};
export type ListPublicationsWithGeneSummaryQueryVariables = Exact<{
    gene: Scalars['String']['input'];
}>;
export type ListPublicationsWithGeneSummaryQuery = {
    __typename?: 'Query';
    listPublicationsWithGene: Array<{
        __typename?: 'PublicationWithGene';
        id: string;
        title: string;
        journal: string;
        pages?: string | null;
        issue?: string | null;
        authors: Array<{
            __typename?: 'Author';
            last_name: string;
        }>;
    }>;
};
export type GeneOntologyAnnotationQueryVariables = Exact<{
    gene: Scalars['String']['input'];
}>;
export type GeneOntologyAnnotationQuery = {
    __typename?: 'Query';
    geneOntologyAnnotation?: Array<{
        __typename?: 'GOAnnotation';
        id: string;
        type: string;
        date: string;
        go_term: string;
        evidence_code: string;
        qualifier: string;
        publication: string;
        assigned_by: string;
        with?: Array<{
            __typename?: 'With';
            id: string;
            db: string;
            name: string;
        }> | null;
        extensions?: Array<{
            __typename?: 'Extension';
            id: string;
            db: string;
            relation: string;
            name: string;
        }> | null;
    }> | null;
};
export type ListStrainsWithGeneQueryVariables = Exact<{
    gene: Scalars['String']['input'];
}>;
export type ListStrainsWithGeneQuery = {
    __typename?: 'Query';
    listStrainsWithGene?: Array<{
        __typename?: 'Strain';
        id: string;
        label: string;
        characteristics?: Array<string> | null;
        in_stock: boolean;
        phenotypes?: Array<{
            __typename?: 'Phenotype';
            phenotype: string;
            publication?: {
                __typename?: 'Publication';
                id: string;
                title: string;
                journal: string;
                pages?: string | null;
                volume?: string | null;
                pub_date?: any | null;
                authors: Array<{
                    __typename?: 'Author';
                    last_name: string;
                    rank?: string | null;
                }>;
            } | null;
        }> | null;
    }> | null;
};
export type PublicationQueryVariables = Exact<{
    id: Scalars['ID']['input'];
}>;
export type PublicationQuery = {
    __typename?: 'Query';
    publication?: {
        __typename?: 'Publication';
        id: string;
        doi?: string | null;
        title: string;
        abstract: string;
        journal: string;
        pub_date?: any | null;
        pages?: string | null;
        issue?: string | null;
        volume?: string | null;
        authors: Array<{
            __typename?: 'Author';
            initials?: string | null;
            last_name: string;
        }>;
    } | null;
};
export type ListRecentPublicationsQueryVariables = Exact<{
    limit?: Scalars['Int']['input'];
}>;
export type ListRecentPublicationsQuery = {
    __typename?: 'Query';
    listRecentPublications?: Array<{
        __typename?: 'Publication';
        id: string;
        doi?: string | null;
        title: string;
        abstract: string;
        journal: string;
        pub_date?: any | null;
        pages?: string | null;
        issue?: string | null;
        volume?: string | null;
        authors: Array<{
            __typename?: 'Author';
            initials?: string | null;
            last_name: string;
        }>;
    }> | null;
};
export type ListPublicationsWithGeneQueryVariables = Exact<{
    gene: Scalars['String']['input'];
}>;
export type ListPublicationsWithGeneQuery = {
    __typename?: 'Query';
    listPublicationsWithGene: Array<{
        __typename?: 'PublicationWithGene';
        id: string;
        doi?: string | null;
        title: string;
        journal: string;
        pub_date?: any | null;
        volume?: string | null;
        pages?: string | null;
        pub_type: string;
        source: string;
        issue?: string | null;
        related_genes: Array<{
            __typename?: 'Gene';
            id: string;
            name: string;
        }>;
        authors: Array<{
            __typename?: 'Author';
            last_name: string;
            rank?: string | null;
        }>;
    }>;
};
export type SearchStocksQueryVariables = Exact<{
    query: Scalars['String']['input'];
    limit?: InputMaybe<Scalars['Int']['input']>;
    entity?: InputMaybe<StockEntityType>;
}>;
export type SearchStocksQuery = {
    __typename?: 'Query';
    searchStocks: {
        __typename?: 'StockSearchResultList';
        limit?: number | null;
        totalCount: number;
        results: Array<{
            __typename?: 'StockSearchResult';
            id: string;
            entity: StockEntityType;
            field: StockSearchFieldEnum;
            display_text: string;
            score: number;
            summary: string;
            stock_label: string;
            in_stock: boolean;
            stock_type: string;
        }>;
    };
};
export type RecentStockSearchesQueryVariables = Exact<{
    limit?: InputMaybe<Scalars['Int']['input']>;
}>;
export type RecentStockSearchesQuery = {
    __typename?: 'Query';
    recentStockSearches: Array<{
        __typename?: 'RecentStockSearch';
        query: string;
        searchedAt: any;
    }>;
};
export type SearchPhenotypesQueryVariables = Exact<{
    query: Scalars['String']['input'];
    limit?: InputMaybe<Scalars['Int']['input']>;
}>;
export type SearchPhenotypesQuery = {
    __typename?: 'Query';
    searchPhenotypes: {
        __typename?: 'StockSearchResultList';
        limit?: number | null;
        totalCount: number;
        results: Array<{
            __typename?: 'StockSearchResult';
            id: string;
            entity: StockEntityType;
            field: StockSearchFieldEnum;
            display_text: string;
            score: number;
            summary: string;
            stock_label: string;
            in_stock: boolean;
            stock_type: string;
        }>;
    };
};
export type ListStockSuggestionsQueryVariables = Exact<{
    query: Scalars['String']['input'];
    limit?: InputMaybe<Scalars['Int']['input']>;
    entity?: InputMaybe<StockEntityType>;
}>;
export type ListStockSuggestionsQuery = {
    __typename?: 'Query';
    listStockSuggestions: {
        __typename?: 'StockSuggestionList';
        limit?: number | null;
        totalCount: number;
        suggestions: Array<{
            __typename?: 'StockSuggestion';
            id: string;
            entity: StockEntityType;
            field: StockSearchFieldEnum;
            display_text: string;
            score: number;
        }>;
    };
};
export type StrainListQueryVariables = Exact<{
    cursor: Scalars['Int']['input'];
    limit: Scalars['Int']['input'];
    filter?: InputMaybe<StrainListFilter>;
}>;
export type StrainListQuery = {
    __typename?: 'Query';
    listStrains?: {
        __typename?: 'StrainListWithCursor';
        nextCursor: number;
        totalCount: number;
        strains: Array<{
            __typename?: 'Strain';
            id: string;
            label: string;
            summary?: string | null;
            in_stock: boolean;
        }>;
    } | null;
};
export type ListStrainsWithPhenotypeQueryVariables = Exact<{
    cursor: Scalars['Int']['input'];
    limit: Scalars['Int']['input'];
    type: Scalars['String']['input'];
    annotation: Scalars['String']['input'];
}>;
export type ListStrainsWithPhenotypeQuery = {
    __typename?: 'Query';
    listStrainsWithAnnotation?: {
        __typename?: 'StrainListWithCursor';
        totalCount: number;
        nextCursor: number;
        strains: Array<{
            __typename?: 'Strain';
            id: string;
            label: string;
            genes?: Array<{
                __typename?: 'Gene';
                name: string;
            }> | null;
            publications?: Array<{
                __typename?: 'Publication';
                id: string;
                pub_date?: any | null;
                title: string;
                journal: string;
                volume?: string | null;
                pages?: string | null;
                authors: Array<{
                    __typename?: 'Author';
                    last_name: string;
                }>;
            }> | null;
        }>;
    } | null;
};
export type ListBacterialStrainsQueryVariables = Exact<{
    [key: string]: never;
}>;
export type ListBacterialStrainsQuery = {
    __typename?: 'Query';
    bacterialFoodSource?: {
        __typename?: 'StrainListWithCursor';
        totalCount: number;
        nextCursor: number;
        strains: Array<{
            __typename?: 'Strain';
            id: string;
            label: string;
            summary?: string | null;
            in_stock: boolean;
        }>;
    } | null;
    symbioticFarmerBacterium?: {
        __typename?: 'StrainListWithCursor';
        totalCount: number;
        nextCursor: number;
        strains: Array<{
            __typename?: 'Strain';
            id: string;
            label: string;
            summary?: string | null;
            in_stock: boolean;
        }>;
    } | null;
};
export type ListStrainsInventoryQueryVariables = Exact<{
    cursor: Scalars['Int']['input'];
    limit: Scalars['Int']['input'];
}>;
export type ListStrainsInventoryQuery = {
    __typename?: 'Query';
    listStrainsWithAnnotation?: {
        __typename?: 'StrainListWithCursor';
        totalCount: number;
        nextCursor: number;
        strains: Array<{
            __typename?: 'Strain';
            id: string;
            label: string;
            summary?: string | null;
            in_stock: boolean;
        }>;
    } | null;
};
export type ListPlasmidsInventoryQueryVariables = Exact<{
    cursor: Scalars['Int']['input'];
    limit: Scalars['Int']['input'];
}>;
export type ListPlasmidsInventoryQuery = {
    __typename?: 'Query';
    listPlasmidsWithAnnotation?: {
        __typename?: 'PlasmidListWithCursor';
        totalCount: number;
        nextCursor: number;
        plasmids: Array<{
            __typename?: 'Plasmid';
            id: string;
            name: string;
            summary?: string | null;
            in_stock: boolean;
        }>;
    } | null;
};
export type PlasmidListFilterQueryVariables = Exact<{
    cursor: Scalars['Int']['input'];
    limit: Scalars['Int']['input'];
    filter?: InputMaybe<PlasmidListFilter>;
}>;
export type PlasmidListFilterQuery = {
    __typename?: 'Query';
    listPlasmids?: {
        __typename?: 'PlasmidListWithCursor';
        nextCursor: number;
        totalCount: number;
        plasmids: Array<{
            __typename?: 'Plasmid';
            id: string;
            name: string;
            summary?: string | null;
            in_stock: boolean;
        }>;
    } | null;
};
export type PlasmidQueryVariables = Exact<{
    id: Scalars['ID']['input'];
}>;
export type PlasmidQuery = {
    __typename?: 'Query';
    plasmid?: {
        __typename?: 'Plasmid';
        id: string;
        name: string;
        summary?: string | null;
        dbxrefs?: Array<string> | null;
        image_map?: string | null;
        sequence?: string | null;
        keywords?: Array<string> | null;
        genbank_accession?: string | null;
        in_stock: boolean;
        depositor: {
            __typename?: 'User';
            first_name: string;
            last_name: string;
        };
        publications?: Array<{
            __typename?: 'Publication';
            id: string;
            pub_date?: any | null;
            title: string;
            journal: string;
            volume?: string | null;
            pages?: string | null;
            doi?: string | null;
            authors: Array<{
                __typename?: 'Author';
                last_name: string;
            }>;
        }> | null;
        genes?: Array<{
            __typename?: 'Gene';
            name: string;
        }> | null;
    } | null;
};
export type StrainQueryVariables = Exact<{
    id: Scalars['ID']['input'];
}>;
export type StrainQuery = {
    __typename?: 'Query';
    strain?: {
        __typename?: 'Strain';
        id: string;
        label: string;
        summary?: string | null;
        species: string;
        plasmid?: string | null;
        dbxrefs?: Array<string> | null;
        in_stock: boolean;
        systematic_name: string;
        genotypes?: Array<string> | null;
        mutagenesis_method?: string | null;
        genetic_modification?: string | null;
        names?: Array<string> | null;
        characteristics?: Array<string> | null;
        parent?: {
            __typename?: 'Strain';
            id: string;
            label: string;
        } | null;
        depositor: {
            __typename?: 'User';
            first_name: string;
            last_name: string;
        };
        publications?: Array<{
            __typename?: 'Publication';
            id: string;
            pub_date?: any | null;
            title: string;
            journal: string;
            volume?: string | null;
            pages?: string | null;
            doi?: string | null;
            authors: Array<{
                __typename?: 'Author';
                last_name: string;
            }>;
        }> | null;
        genes?: Array<{
            __typename?: 'Gene';
            name: string;
        }> | null;
        phenotypes?: Array<{
            __typename?: 'Phenotype';
            phenotype: string;
            note?: string | null;
            assay?: string | null;
            environment?: string | null;
            publication?: {
                __typename?: 'Publication';
                id: string;
                pub_date?: any | null;
                title: string;
                journal: string;
                volume?: string | null;
                pages?: string | null;
                authors: Array<{
                    __typename?: 'Author';
                    last_name: string;
                }>;
            } | null;
        }> | null;
    } | null;
};
export type ListRecentPlasmidsQueryVariables = Exact<{
    limit?: Scalars['Int']['input'];
}>;
export type ListRecentPlasmidsQuery = {
    __typename?: 'Query';
    listRecentPlasmids?: Array<{
        __typename?: 'Plasmid';
        id: string;
        created_at: any;
        name: string;
    }> | null;
};
export type ListRecentStrainsQueryVariables = Exact<{
    limit?: Scalars['Int']['input'];
}>;
export type ListRecentStrainsQuery = {
    __typename?: 'Query';
    listRecentStrains?: Array<{
        __typename?: 'Strain';
        id: string;
        created_at: any;
        systematic_name: string;
    }> | null;
};
export type ListPhenotypesQueryVariables = Exact<{
    search: Scalars['String']['input'];
}>;
export type ListPhenotypesQuery = {
    __typename?: 'Query';
    listPhenotypes: Array<string>;
};
export type ListPhenotypeEnvironmentsQueryVariables = Exact<{
    search: Scalars['String']['input'];
}>;
export type ListPhenotypeEnvironmentsQuery = {
    __typename?: 'Query';
    listPhenotypeEnvironments: Array<string>;
};
export type ListPhenotypeAssaysQueryVariables = Exact<{
    search: Scalars['String']['input'];
}>;
export type ListPhenotypeAssaysQuery = {
    __typename?: 'Query';
    listPhenotypeAssays: Array<string>;
};
export type UserByEmailQueryVariables = Exact<{
    email: Scalars['String']['input'];
}>;
export type UserByEmailQuery = {
    __typename?: 'Query';
    userByEmail?: {
        __typename?: 'User';
        id: string;
    } | null;
};
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockLoginMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { login }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockLoginMutation: (resolver: GraphQLResponseResolver<LoginMutation, LoginMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockLogoutMutation(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { logout }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockLogoutMutation: (resolver: GraphQLResponseResolver<LogoutMutation, LogoutMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateContentMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createContent }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockCreateContentMutation: (resolver: GraphQLResponseResolver<CreateContentMutation, CreateContentMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateContentMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { updateContent }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockUpdateContentMutation: (resolver: GraphQLResponseResolver<UpdateContentMutation, UpdateContentMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteContentMutation(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { deleteContent }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockDeleteContentMutation: (resolver: GraphQLResponseResolver<DeleteContentMutation, DeleteContentMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateGeneGeneralInfoMutation(
 *   ({ query, variables }) => {
 *     const { id, input } = variables;
 *     return HttpResponse.json({
 *       data: { createGeneGeneralInfo }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockCreateGeneGeneralInfoMutation: (resolver: GraphQLResponseResolver<CreateGeneGeneralInfoMutation, CreateGeneGeneralInfoMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateGeneGeneralInfoMutation(
 *   ({ query, variables }) => {
 *     const { id, input } = variables;
 *     return HttpResponse.json({
 *       data: { updateGeneGeneralInfo }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockUpdateGeneGeneralInfoMutation: (resolver: GraphQLResponseResolver<UpdateGeneGeneralInfoMutation, UpdateGeneGeneralInfoMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateOrderMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createOrder }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockCreateOrderMutation: (resolver: GraphQLResponseResolver<CreateOrderMutation, CreateOrderMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateStrainMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createStrain }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockCreateStrainMutation: (resolver: GraphQLResponseResolver<CreateStrainMutation, CreateStrainMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateStrainMutation(
 *   ({ query, variables }) => {
 *     const { id, input } = variables;
 *     return HttpResponse.json({
 *       data: { updateStrain }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockUpdateStrainMutation: (resolver: GraphQLResponseResolver<UpdateStrainMutation, UpdateStrainMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockAddStrainPhenotypeMutation(
 *   ({ query, variables }) => {
 *     const { strainId, input } = variables;
 *     return HttpResponse.json({
 *       data: { addStrainPhenotype }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockAddStrainPhenotypeMutation: (resolver: GraphQLResponseResolver<AddStrainPhenotypeMutation, AddStrainPhenotypeMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateStrainPhenotypeMutation(
 *   ({ query, variables }) => {
 *     const { strainId, target, payload } = variables;
 *     return HttpResponse.json({
 *       data: { updateStrainPhenotype }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockUpdateStrainPhenotypeMutation: (resolver: GraphQLResponseResolver<UpdateStrainPhenotypeMutation, UpdateStrainPhenotypeMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUploadFileMutation(
 *   ({ query, variables }) => {
 *     const { file } = variables;
 *     return HttpResponse.json({
 *       data: { uploadFile }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockUploadFileMutation: (resolver: GraphQLResponseResolver<UploadFileMutation, UploadFileMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateUserMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createUser }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockCreateUserMutation: (resolver: GraphQLResponseResolver<CreateUserMutation, CreateUserMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateUserMutation(
 *   ({ query, variables }) => {
 *     const { id, input } = variables;
 *     return HttpResponse.json({
 *       data: { updateUser }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockUpdateUserMutation: (resolver: GraphQLResponseResolver<UpdateUserMutation, UpdateUserMutationVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListContentByNamespaceQuery(
 *   ({ query, variables }) => {
 *     const { namespace, limit } = variables;
 *     return HttpResponse.json({
 *       data: { listContentByNamespace }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListContentByNamespaceQuery: (resolver: GraphQLResponseResolver<ListContentByNamespaceQuery, ListContentByNamespaceQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockContentBySlugQuery(
 *   ({ query, variables }) => {
 *     const { slug } = variables;
 *     return HttpResponse.json({
 *       data: { contentBySlug }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockContentBySlugQuery: (resolver: GraphQLResponseResolver<ContentBySlugQuery, ContentBySlugQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockContentQuery(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { content }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockContentQuery: (resolver: GraphQLResponseResolver<ContentQuery, ContentQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListOrganismsQuery(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { listOrganisms }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListOrganismsQuery: (resolver: GraphQLResponseResolver<ListOrganismsQuery, ListOrganismsQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockGeneGeneralInformationSummaryQuery(
 *   ({ query, variables }) => {
 *     const { gene } = variables;
 *     return HttpResponse.json({
 *       data: { geneGeneralInformation }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockGeneGeneralInformationSummaryQuery: (resolver: GraphQLResponseResolver<GeneGeneralInformationSummaryQuery, GeneGeneralInformationSummaryQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockGeneOntologyAnnotationSummaryQuery(
 *   ({ query, variables }) => {
 *     const { gene } = variables;
 *     return HttpResponse.json({
 *       data: { geneOntologyAnnotation }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockGeneOntologyAnnotationSummaryQuery: (resolver: GraphQLResponseResolver<GeneOntologyAnnotationSummaryQuery, GeneOntologyAnnotationSummaryQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListPublicationsWithGeneSummaryQuery(
 *   ({ query, variables }) => {
 *     const { gene } = variables;
 *     return HttpResponse.json({
 *       data: { listPublicationsWithGene }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListPublicationsWithGeneSummaryQuery: (resolver: GraphQLResponseResolver<ListPublicationsWithGeneSummaryQuery, ListPublicationsWithGeneSummaryQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockGeneOntologyAnnotationQuery(
 *   ({ query, variables }) => {
 *     const { gene } = variables;
 *     return HttpResponse.json({
 *       data: { geneOntologyAnnotation }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockGeneOntologyAnnotationQuery: (resolver: GraphQLResponseResolver<GeneOntologyAnnotationQuery, GeneOntologyAnnotationQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListStrainsWithGeneQuery(
 *   ({ query, variables }) => {
 *     const { gene } = variables;
 *     return HttpResponse.json({
 *       data: { listStrainsWithGene }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListStrainsWithGeneQuery: (resolver: GraphQLResponseResolver<ListStrainsWithGeneQuery, ListStrainsWithGeneQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPublicationQuery(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { publication }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockPublicationQuery: (resolver: GraphQLResponseResolver<PublicationQuery, PublicationQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListRecentPublicationsQuery(
 *   ({ query, variables }) => {
 *     const { limit } = variables;
 *     return HttpResponse.json({
 *       data: { listRecentPublications }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListRecentPublicationsQuery: (resolver: GraphQLResponseResolver<ListRecentPublicationsQuery, ListRecentPublicationsQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListPublicationsWithGeneQuery(
 *   ({ query, variables }) => {
 *     const { gene } = variables;
 *     return HttpResponse.json({
 *       data: { listPublicationsWithGene }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListPublicationsWithGeneQuery: (resolver: GraphQLResponseResolver<ListPublicationsWithGeneQuery, ListPublicationsWithGeneQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockSearchStocksQuery(
 *   ({ query, variables }) => {
 *     const { query, limit, entity } = variables;
 *     return HttpResponse.json({
 *       data: { searchStocks }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockSearchStocksQuery: (resolver: GraphQLResponseResolver<SearchStocksQuery, SearchStocksQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRecentStockSearchesQuery(
 *   ({ query, variables }) => {
 *     const { limit } = variables;
 *     return HttpResponse.json({
 *       data: { recentStockSearches }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockRecentStockSearchesQuery: (resolver: GraphQLResponseResolver<RecentStockSearchesQuery, RecentStockSearchesQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockSearchPhenotypesQuery(
 *   ({ query, variables }) => {
 *     const { query, limit } = variables;
 *     return HttpResponse.json({
 *       data: { searchPhenotypes }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockSearchPhenotypesQuery: (resolver: GraphQLResponseResolver<SearchPhenotypesQuery, SearchPhenotypesQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListStockSuggestionsQuery(
 *   ({ query, variables }) => {
 *     const { query, limit, entity } = variables;
 *     return HttpResponse.json({
 *       data: { listStockSuggestions }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListStockSuggestionsQuery: (resolver: GraphQLResponseResolver<ListStockSuggestionsQuery, ListStockSuggestionsQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockStrainListQuery(
 *   ({ query, variables }) => {
 *     const { cursor, limit, filter } = variables;
 *     return HttpResponse.json({
 *       data: { listStrains }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockStrainListQuery: (resolver: GraphQLResponseResolver<StrainListQuery, StrainListQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListStrainsWithPhenotypeQuery(
 *   ({ query, variables }) => {
 *     const { cursor, limit, type, annotation } = variables;
 *     return HttpResponse.json({
 *       data: { listStrainsWithAnnotation }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListStrainsWithPhenotypeQuery: (resolver: GraphQLResponseResolver<ListStrainsWithPhenotypeQuery, ListStrainsWithPhenotypeQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListBacterialStrainsQuery(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { listStrainsWithAnnotation, listStrainsWithAnnotation }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListBacterialStrainsQuery: (resolver: GraphQLResponseResolver<ListBacterialStrainsQuery, ListBacterialStrainsQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListStrainsInventoryQuery(
 *   ({ query, variables }) => {
 *     const { cursor, limit } = variables;
 *     return HttpResponse.json({
 *       data: { listStrainsWithAnnotation }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListStrainsInventoryQuery: (resolver: GraphQLResponseResolver<ListStrainsInventoryQuery, ListStrainsInventoryQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListPlasmidsInventoryQuery(
 *   ({ query, variables }) => {
 *     const { cursor, limit } = variables;
 *     return HttpResponse.json({
 *       data: { listPlasmidsWithAnnotation }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListPlasmidsInventoryQuery: (resolver: GraphQLResponseResolver<ListPlasmidsInventoryQuery, ListPlasmidsInventoryQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPlasmidListFilterQuery(
 *   ({ query, variables }) => {
 *     const { cursor, limit, filter } = variables;
 *     return HttpResponse.json({
 *       data: { listPlasmids }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockPlasmidListFilterQuery: (resolver: GraphQLResponseResolver<PlasmidListFilterQuery, PlasmidListFilterQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPlasmidQuery(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { plasmid }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockPlasmidQuery: (resolver: GraphQLResponseResolver<PlasmidQuery, PlasmidQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockStrainQuery(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { strain }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockStrainQuery: (resolver: GraphQLResponseResolver<StrainQuery, StrainQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListRecentPlasmidsQuery(
 *   ({ query, variables }) => {
 *     const { limit } = variables;
 *     return HttpResponse.json({
 *       data: { listRecentPlasmids }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListRecentPlasmidsQuery: (resolver: GraphQLResponseResolver<ListRecentPlasmidsQuery, ListRecentPlasmidsQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListRecentStrainsQuery(
 *   ({ query, variables }) => {
 *     const { limit } = variables;
 *     return HttpResponse.json({
 *       data: { listRecentStrains }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListRecentStrainsQuery: (resolver: GraphQLResponseResolver<ListRecentStrainsQuery, ListRecentStrainsQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListPhenotypesQuery(
 *   ({ query, variables }) => {
 *     const { search } = variables;
 *     return HttpResponse.json({
 *       data: { listPhenotypes }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListPhenotypesQuery: (resolver: GraphQLResponseResolver<ListPhenotypesQuery, ListPhenotypesQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListPhenotypeEnvironmentsQuery(
 *   ({ query, variables }) => {
 *     const { search } = variables;
 *     return HttpResponse.json({
 *       data: { listPhenotypeEnvironments }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListPhenotypeEnvironmentsQuery: (resolver: GraphQLResponseResolver<ListPhenotypeEnvironmentsQuery, ListPhenotypeEnvironmentsQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockListPhenotypeAssaysQuery(
 *   ({ query, variables }) => {
 *     const { search } = variables;
 *     return HttpResponse.json({
 *       data: { listPhenotypeAssays }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockListPhenotypeAssaysQuery: (resolver: GraphQLResponseResolver<ListPhenotypeAssaysQuery, ListPhenotypeAssaysQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUserByEmailQuery(
 *   ({ query, variables }) => {
 *     const { email } = variables;
 *     return HttpResponse.json({
 *       data: { userByEmail }
 *     })
 *   },
 *   requestOptions
 * )
 */
export declare const mockUserByEmailQuery: (resolver: GraphQLResponseResolver<UserByEmailQuery, UserByEmailQueryVariables>, options?: RequestHandlerOptions) => import("msw").GraphQLHandler;
