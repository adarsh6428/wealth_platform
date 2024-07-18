import { Nullable } from './generic.types'

export interface IKeyValue {
    key: string
    value: string
}

export interface ICurrentSelectedOptionsWithId {
    field: string
    id: number
}

export interface ICompleteHealthProductResp {
    quotationId: string
    productSuggestionLogId: number
    statusCode: number
    errorMessage: string
    card: IProductSuggestionsData[]
}

export interface IProductSuggestionLog {
    productSuggestionLogId: number
    selectedProductId: string
    updateby: string
}

export interface IProductSuggestionsData {
    status: string
    productID: number
    productName: string
    companyName: string
    companyId: string
    addOns: IKeyValue[]
    riders: IKeyValue[]
    params: IHealthApiSetObjectState
    errorMessage?: IKeyValue[]
    featuresToDisplay: string
    optionalPackage: Nullable<IKeyValue[]>
    productFeatures: string | null
    features: string[]
    suggestionCode: string
    suggestionName: string
    policyTerm: string
    sumAssured: string
    finalPremiumTable: IFinalPremium[]
    waiting: number // in months
}

export interface IFinalPremium {
    Key: string
    Name: string
    Section: string
    Value: number
}

export interface IInsuredInput {
    key: string
    value: string | undefined
}

export interface ISelectedCheckbox {
    InsuredInputs: IInsuredInput[]
}

export interface IFeaturestoDisplay {
    Description: string
    FeaturesName: string
    ToDisplay: boolean
    UIHead: string
}

export interface ICurrentSelectedProduct {
    productID: number
    suggestionCode: string
}

export interface IHealthApiSetObjectState {
    APIKey: string
    PolicyDetails: IKeyValue[]
    InsuredDetails: {
        InsuredInputs: IKeyValue[]
    }[]
    AddOns?: IKeyValue[]
    ComboInput?: IKeyValue[]
}

// export interface IFinalPremium {
//     BASE_PREM: number
//     BASE_PREM_UW: number
//     EMPLOYEE_DISC_AMOUNT: number
//     PT_DISC_AMOUNT: number
//     ST_INSTRUCTION_DISC_AMOUNT: number
//     MCHI_DISC_AMOUNT: number
//     WORKSITE_DISC_AMOUNT: number
//     FAMILY_DISC_AMOUNT: number
//     TOTAL_BOOSTER: string
//     TOTAL_DEDUCTIBLE: string
//     TOTAL_NONPAYBLE: string
//     TOTAL_PA: string
//     TOTAL_OPD: string
//     COPAY_WAIVER: string
//     TOTAL_WORLDWIDEAC: string
//     TOTAL_WELLNESS: string
//     RIDER_PREM_CI: number
//     MODAL_PREM: number
//     TAX_MP: number
//     MODAL_PREM_TAX: number
//     TOTAL_HEALTHCHECKUP: string
//     TOTAL_DISCOUNT_AMOUNT: number
//     TOTAL_ADDONS: number
//     TOTAL_OPTIONALPACKAGE: number
//     RIDER_PREM_IFTC: number
//     TOTAL_OPTIONAL_COVER: number
//     TOTAL_RIDER_PREM: number
// }

export interface IFilterHealthValues {
    sumAssured: string
    sumAssuredInput?: string | undefined
    waitingPeriod: string
    insurer: string[]
}

export interface IFeatureList {
    id: string
    featureCode: string
    featureName: string
    description: string
    sequence: string
}

export interface IProductInputApiMaster {
    CoverType: ICoverTypeInput[]
    Insured_Category: IInsuredCategory[]
    InputKeyword: IInputKeyword[]
    FamilyCombination: string[]
    Insured_Relationship: IInsuredRelationship[]
    RelationshipMaster: IRelationshipMaster[]
    Age_Master: IAgeMaster[]
    PolicyKeyword: IPolicyKeyword[]
    InputKeywordDefaultValues: IInputKeywordDefaultValues[]
    ProductRiderMap: IProductRiderMap[]
    RiderInputs: IRiderInputs[]
    TBL_HI_ADDON: ITBLHIADDON[]
    TBL_HI_PROD_GEOGRAPHY: ITblHiProdGeography[]
}

interface ICoverTypeInput {
    ID: number
    CategoryTypeId: number
    CategoryTypeName: string
    TypeName: string
    TypeCode: string
    DefaultCalc: string
    AddedDate: string
    UpdatedDate: string
    ProductId: number
}

interface IInsuredCategory {
    ID: number
    mCategory: string
    Member_Description: string
    Min_Count: number
    Max_Count: number
    MinAge: number | null
    MaxAge: number | null
    Parent_category: string
    Section: string
    Display: boolean
    AddedDate: string
    family_combo: boolean
    CoverageType: string
}

interface IInputKeywordValue {
    Id: number
    Keyword: string
    ValueField: string
    TextField: string
    Dependencies: string
}

interface IInputKeyword {
    IsMapped: boolean | null
    Id: number
    ProductId: number
    Sequence: number
    KeywordName: string | null
    Keyword: string
    FieldType: string
    KeywordType: string | null
    ConditionJS: string
    FieldCaption: string
    CategoryId: string
    ControlType: string | null
    ColWidth: number | null
    ParentControl: string | null
    Dependencies: string
    DefaultValue: string
    IsMandatory: boolean
    AddOnsType: string | null
    KeywordValues: IInputKeywordValue[]
}

interface IInsuredRelationship {
    ID: number
    RelationshipName: string
    Category: string
    Gender: string
    Relationship_ID: string
    Cross_Relationship_IDs: string | null
}

interface IRelationshipMaster {
    ID: number
    RelationshipDisplayName: string
    Category: string
    Gender: string
    AddedDate: string
    UpdatedDate: string
    RelationshipId: string
}

interface IAgeMaster {
    AgeMasterId: number
    ProductId: number
    FromPt: number | null
    ToPt: number | null
    FromPpt: number | null
    ToPpt: number | null
    FromPtPptId: number | null
    ToPtPptId: number | null
    OptionId: string
    FromSA: number | null
    ToSA: number | null
    FromAnnualPremium: number | null
    ToAnnualPremium: number | null
    CategoryId: string
    MinEntryAge: number
    MinEntryReference: string
    MaxEntryAge: number
    MinMaturityAge: number | null
    MaxMaturityAge: number | null
    Relationship_ID: string | null
}

export interface IPolicyKeywordValue {
    Id: number
    Keyword: string
    ValueField: string
    TextField: string
    Dependencies: string
}

export interface IPolicyKeyword {
    IsMapped: boolean
    Id: number
    ProductId: number
    Sequence: number
    KeywordName: string | null
    Keyword: string
    FieldType: string
    KeywordType: string
    ConditionJS: string
    FieldCaption: string
    CategoryId: string
    ControlType: 'Dropdown' | 'Number' | 'DOB' | 'Text' | 'Radio' | null
    ColWidth: number | null
    ParentControl: string | null
    Dependencies: string
    DefaultValue: string
    ControlGivenTo: string
    IsMandatory: boolean
    AddOnsType: string
    KeywordValues: IPolicyKeywordValue[]
}

export interface IInputKeywordDefaultValues {
    Id: number
    Keyword: string
    ValueField: string
    TextField: string
    Dependencies: string | null
}

export interface IProductRiderMap {
    ProductName: string
    ShortForm: string
    ProductId: number
    RiderId: number
    CoverageType: string
    CalculationType: string
}

export interface IRiderInputsValue {
    Id: number
    Keyword: string
    ValueField: string
    TextField: string
    Dependencies: string | null
}

export interface IRiderInputs {
    IsMapped: boolean
    Id: number
    ProductId: number
    Sequence: number
    KeywordName: string | null
    Keyword: string
    FieldType: string
    KeywordType: string
    ConditionJS: string
    FieldCaption: string
    CategoryId: string
    ControlType: string
    ColWidth: number | null
    ParentControl: string | null
    Dependencies: string
    DefaultValue: string | null
    IsMandatory: boolean
    AddOnsType: string | null
    KeywordValues: IRiderInputsValue[]
}

interface ITBLHIADDON {
    ID: number
    ProductId: number
    AddOnsId: number | null
    RiderId: number
    AllWomen: boolean
    OptionId: string
    Eligibility: string | null
    IsIndividual: boolean | null
    EligibilityJS: string | null
}

interface ITblHiProdGeography {
    ID: number
    ProductId: number
    GEOGRAPHY: string
    StateCityID: number | null
    StateId: string
    AddedDate: string
    UpdatedDate: string
    Pincode: number
}
