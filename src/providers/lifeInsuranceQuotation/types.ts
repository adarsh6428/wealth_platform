import { LabelWithValue } from 'src/utilities'

export interface IDynamicDropdown extends IGenericInsuranceField {
    level: number
    isPTDependent: boolean
}
export interface IGenericInsuranceField {
    fieldType: string
    id: string
    label: string
    options?: LabelWithValue<string | number>[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange?: (event: any) => void
    disabled?: boolean
    hidden?: boolean
    tooltip?: string
}

export interface IFundsTableData {
    title: string
    headers: {
        field: string
        headerName: string
    }[]
    data: {
        id: number
        fundName: string
        fundAllocationId: string
        fundUIN: string
    }[]
}
