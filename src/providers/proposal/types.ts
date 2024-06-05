import { Nullable, TProposalFormSchema } from 'src/utilities'

export interface IInitialProposalDataOriginal {
    UniqueId: string
    ProdPremDetals: string
    ProductID: number
    IsMultiNominee: number
    APPID: number
    CategoryType: string
    IsSameProposer: boolean
    ExistingACDetails: never[]
    PForm: string
    PValue: string
    PQueryConditionMaster: string
    defaultValue: string
    SavedInfo: string
    postQuotationData: { [key: string]: string }
}
export interface IInitialProposalData {
    PFProductMappingFormData: IPForm[] // contains form fields/ controls
    PFProductFormValueList: IPValue[] // contains options
    PFQueryConditionMasterData: IPQueryConditionMaster[] // contains queries
    PFProposalFormData: ISavedInfo[]
    PFProductDefualtValue: IDefaultValue[]
}

export interface IDefaultValue {
    ControlId: string
    Defaultvalue: string
    Id: number
    IsEditable: boolean
    Isvisible: boolean
    ValueFrom: null
}

export interface ILocalPForm extends IPForm {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (e?: any) => void
}

export interface IPForm {
    Id: number
    ProductId: number
    SectionId: null
    Sequence: number
    ParentId: string
    ControlType: ControlTypeEnum | null
    ControlId: string
    Caption: Nullable<string>
    ShowCaption: boolean | null
    VisibleCondition: number | null
    MainDescription: Nullable<string>
    PlaceHolder: Nullable<string>
    InputInstructions: Nullable<string>
    ControlGroup: null
    DefaultValue: Nullable<string>
    EnableCondition: number | null
    AvailableValue: null
    RequiredFieldCondition: number | null
    RegEx: Nullable<string>
    MinValue: Nullable<string>
    MaxValue: Nullable<string>
    MinLength: number
    MaxLength: number | null
    ListValueGroup: null
    Info: null
    AllowMultiple: boolean | null
    AllowedExtensions: AllowedExtensions | null
    BrowseButton: BrowseButton | null
    MaxFileSizeKB: number | null
    DaysDisabled: null
    CaptionClass: null
    MinValueMessage: string | null
    MaxValueMessage: string | null
    RequiredMessage: Nullable<string>
    FieldSize: number | null
    StepID: number
    ModuelID: null
    ISGroupBlock: string
    IsGroupControl: number
    FkProposalFieldID: null
    APIKeyName: null
    Keyword: Nullable<string>
    ISActive: number
    HideReview: boolean | null
    RegexFailedMessage: Nullable<string>
    StepGroupID: number
    StepGroupName: string
}

export enum AllowedExtensions {
    Null = 'NULL',
}

export enum BrowseButton {
    Browse = 'Browse',
    Browser = 'Browser',
    Filter3X = 'filter@3x',
}

export enum ControlTypeEnum {
    CheckBox = 'CheckBox',
    Date = 'Date',
    Dob = 'DOB',
    Dropdown = 'Dropdown',
    Group = 'Group',
    Label = 'Label',
    Mobile = 'Mobile',
    MultiSelDropdown = 'MultiSelDropdown',
    Page = 'Page',
    Radio = 'Radio',
    Repeater = 'Repeater',
    RepeaterInGroup = 'RepeaterInGroup',
    Text = 'Text',
    Time = 'Time',
}

export interface ILocalPValue extends IPValue {
    show: boolean
}

export interface IPValue {
    Id: number
    ProductId: number
    ControlId: string
    Display: string
    Value: string
    DefaultSelected: boolean
    DisplaySequence: number
    StepID: number
}

export interface ISavedProposalFormData {
    pfProposalFormDataList: PfProposalFormDataList[]
    pfUploadDocsDetailsList: Nullable<Array<unknown>>
}

export interface PfProposalFormDataList {
    id: number
    proposaldata: string
    stepid: number
    proposaluniqueid: string
    createddate: Date
    updateddate: Date
    isdeleted: boolean
    createdby: string
    updatedby: string
}

export interface ISavedInfo {
    PIId: number
    PControlId: string
    PValue: string
    ProductID: null
    StepID: number
}

export interface IPQueryConditionMaster {
    Id: number
    ConditionGrpType: null | string
    FKProposalType_ID: number
    ControlIdChange: string
    ControlIdAction: string
    Action: string
    PrePopulate: boolean
    PrePopulateValue: null | string
    Query: string
    ProductId: number
    UserId: null | string
}
export interface IPFormObj {
    show: Record<string, boolean>
    enable: Record<string, boolean>
    required: Record<string, boolean>
    val: TProposalFormSchema
    options: Record<string, Record<string, boolean>>
}

export interface BulkChangeActionProps {
    fieldIds?: string[]
    pFormParam?: IPForm[]
    pQueryConditionMasterParam?: Record<string, IPQueryConditionMaster[]>
    pFormDefaultValuesParam?: Record<string, string | number>
    pValueByControlIdParam?: Record<string, ILocalPValue[]>
}

export interface IPartialSaveForm {
    PIId: number
    PControlId: string
    PValue: TProposalFormSchema[keyof TProposalFormSchema]
    PCaption: Nullable<string>
}

export interface ISaveProposalPayload {
    id: number
    proposaldata: string
    stepid: number
    proposaluniqueid: string
    createddate: Date
    updateddate: Date
    isdeleted: boolean
    createdby: string
    updatedby: string
}

export interface IProposalDataPayload {
    ControlId: string
    Value: string
}
