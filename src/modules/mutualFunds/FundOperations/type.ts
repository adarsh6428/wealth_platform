import { Nullable } from 'src/utilities'

export interface ISTPData {
    stpschememasterid: number
    amccode: string
    amcname: string
    bseschemecode: string
    schemename: string
    schemeisin: string
    schemetype: string
    astptransactionmode: string
    astpInMinimumInstallmentAmount: number
    astpInMaximumInstallmentAmount: number
    astpInMultiplierAmount: number
    astpOutMinimumInstallmentAmount: number
    astpOutMaximumInstallmentAmount: number
    astpOutMultiplierAmount: number
    astpMinimumInstallmentUnits: number
    astpMaximumInstallmentUnits: number
    astpMultiplierUnits: number
    astpMinimumInstallmentNumbers: number
    astpMaximumInstallmentNumbers: number
    astpRegIn: string
    astpRegOut: string
    astpFrequency: string
    astpDates: Nullable<string>
    astpMinimumGap: number
    astpMaximumGap: number
    astpInstallmentGap: number
    astpStatus: number
    isdeleted: boolean
    addeddate: string
    updateddate: null
}

export interface ISWPData {
    swpschememasterid: number
    amcCode: string
    amcName: string
    bseSchemeCode: string
    schemeName: string
    schemeIsin: string
    schemeType: string
    aswpTransactionMode: string
    aswpMinimumInstallmentAmount: number
    aswpMaximumInstallmentAmount: number
    aswpMultiplierAmount: number
    aswpMinimumInstallmentUnits: number
    aswpMaximumInstallmentUnits: number
    aswpMultiplierUnits: number
    aswpMinimumInstallmentNumbers: number
    aswpMaximumInstallmentNumbers: number
    aswpFrequency: string
    aswpDates: string
    aswpMinimumGap: number
    aswpMaximumGap: number
    aswpInstallmentGap: number
    aswpStatus: number
    isdeleted: boolean
    addeddate: string
    updateddate: null
}
