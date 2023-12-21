import { Nullable } from 'src/utilities'

export interface IInitialProposalData {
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

export interface ILocalPForm extends IPForm {
    onChange: () => void
}

export interface IPForm {
    Id: number
    ProductId: number
    SectionId: null
    Sequence: number
    ParentId: string
    ControlType: ControlType | null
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

export enum ControlType {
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

export enum MaxValueMessage {
    MaxValueMessagePleaseCheckMaximumValue = 'Please check maximum value',
    PleaseCheckMaximumValue = 'Please check Maximum value',
}

export enum MinValueMessage {
    MinValueMessagePleaseCheckMinimumValue = 'Please check minimum value ',
    PleaseCheckMinimumValue = 'Please check minimum value',
}

export enum StepGroupName {
    BasicInformation = 'Basic Information',
    HealthAndLifestyleQuestions = 'Health and Lifestyle Questions',
    OtherDetails = 'Other Details',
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
export interface ISavedInfo {
    PIId: number
    PControlId: string
    PValue: string
    ProductID: null
    StepID: number
}

export interface IPQueryConditionMaster {
    Id: number
    FKProposalType_ID: number
    ControlIdChange: string
    ControlIdAction: string
    Action: string
    PrePopulate: boolean
    PrePopulateValue: null | string
    Query: string
    ProductId: number
}

export enum Action {
    Attribute = 'attribute',
    Copy = 'copy',
    Disable = 'disable',
    DisableCopy = 'disable|copy',
    Hide = 'hide',
    Required = 'required',
}
