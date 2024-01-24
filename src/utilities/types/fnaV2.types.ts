import { Goal, LabelWithValue } from '.'
import { TRetirementSchema } from '..'

export type TFNAGroupName =
    | 'spendingOverview'
    | 'financialSafeguards'
    // | 'retirementDetails'
    | 'investingAttitude'
    | 'incomeOverview'

export type TFNAQuestionGroup = Record<
    keyof IFNAQuestionsGroup,
    IFNAQuestionsGroup[keyof IFNAQuestionsGroup]
>

export interface IFNAField {
    label: string
    value: string
    type: IFieldType
    placeholder?: string
    helpText?: React.ReactNode
    options?: (LabelWithValue<string | number> & { optionId?: string })[]
}

export type IFieldType =
    | 'currencyInput'
    | 'dropdown'
    | 'radio'
    | 'currencyInputWords'
export interface IFNAQuestionsGroup {
    spendingOverview: IFNAGroup
    financialSafeguards: IFNAGroup
    // retirementDetails: IFNAGroup
    investingAttitude: IInvestingAttitudeGroup
    incomeOverview: IFNAGroup
}

export interface IFNAGroup {
    label: string
    value: string
    fields: IFNAField[]
}
export interface IInvestingAttitudeGroup {
    label: string
    value: string
    fields: IGenericFNAField[]
}

export interface IRiskAppetiteOptions {
    optionId: string
    label: React.ReactNode
    value: number
    riskLevel: string
    riskColor: string
    icon: React.ReactNode
}
export interface IRadioIconField {
    helpText?: React.ReactNode
    placeholder?: string
    label: string
    value: string
    type: 'radioWithIcon'
    options: IRiskAppetiteOptions[]
}

export type IGenericFNAField = IFNAField | IRadioIconField

export interface IPostFna {
    customerId: string
    fnaId?: string
    inputJson: string
    outputJson: string
    fNAScore: number
    custFNAScore: number
    custFNAComplPercent: number
}

export interface IRetirementData {
    formValues: TRetirementSchema
    goalFields: Goal
}
