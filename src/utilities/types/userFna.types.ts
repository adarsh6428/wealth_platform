import { ERiskProfileCode } from 'src/modules/fnaV2/constants'
import { IFnaAnalysisGroup } from 'src/modules/fnaV2/helper'
import { Nullable, TFnaFormSchema } from '..'

export interface IClientFna {
    customerId?: string
    fnaId?: string
    inputJson?: string
    outputJson?: string
    fNAScore?: 0
    custFNAScore?: 0
    custFNAComplPercent?: 0
}

export interface IClientFnaResponse {
    allCustFNAList: ICustFNAData[]
    custFNAExpired: ICustFNAData[] | undefined
    custFNAList: ICustFNAData[] | undefined
    custFnaScore: number
    custFnaComplPercent: number
    isCustomerFnaExpired: boolean
}

export interface IDueDateOption {
    label: string
    value: Date | string
    optionId: string
}

export interface IFnaInput {
    formValues?: TFnaFormSchema
    dueDates?: Record<
        'lifeProtection' | 'medical' | 'retirement',
        Nullable<IDueDateOption>
    >
    updatedAt?: Date
}

export interface IParsedCustFNAList {
    fnaId: string
    input: IFnaInput
    output: IFnaOutput
    score: number
}

export interface ICustFNAData {
    dateadded: string
    fnaId: string
    fnaexpirydate: string
    input: IFnaInput
    output: IFnaOutput
    score: number
}

export interface IFnaOutput {
    backupSavings: IFnaAnalysisGroup
    lifeProtection: IFnaAnalysisGroup
    medical: IFnaAnalysisGroup
    retirement: IFnaAnalysisGroup
    riskProfile: ERiskProfileCode
}
