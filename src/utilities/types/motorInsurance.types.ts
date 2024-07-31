import { Nullable } from '.'

export interface IMakeVehicleList {
    displayTop: Nullable<boolean>
    make: string
}

export interface IVehicleMasterList {
    id: number
    vehicleid: number
    vehicletypeid: number
    vehiclesubtypeid: number
    make: string
    modal: string
    variant: string | null
    noofwheels: number | null
    cubiccapacity: number
    fueltype: string
    fuelcapacity: number | null
    seatingcapacity: number
    carryingcapacity: number
    bodytype: string | null
    vehiclebodytypedesc: string | null
    sizetype: string | null
    vehiclemode: string | null
    segmentdescription: string
    displaytop: string | null
    topmodal: string | null
    makemodelvariant: string
    agematch: number
    grossvehicleweight: number | null
    createdby: string | null
    createdon: string | null
    updatedby: string | null
    updatedon: string | null
    isdeleted: boolean
    dateadded: string
    description: string | null
    status: number
}

export interface IRTOMaster {
    rtoid: number
    rtoname: string
    rtocode: string
    rtozone: string
    statecode: string
    createdby: string | null
    createdon: string | null
    updatedby: string | null
    updatedon: string | null
    isdeleted: boolean
}

export interface IAddOnMasterList {
    id: number
    addoncode: string
    addonname: string
    addondescription: string
    depvariable: string
    addontype: string
    vehicletypeid: number
    createdby?: string | null
    createdon?: Date | null
    updatedby?: string | null
    updatedon?: Date | null
    isdeleted: boolean
}

export interface AdditionalField {
    key: string
    keyInput: string | null
    value: string
    keyCaption: string
    keyTooltip: string
    keyCategory: string
    isApplicable: string
    isMandatory: string
    isSelected: string
}

export interface IMotorPremiumMasterList {
    companyName: string
    productName: string
    productID: string
    idvAmout: string | null
    finalPremium: string | null
    minIDVAmout: string | null
    maxIDVAmount: string | null
    netPremium: string
    gst: string
    grossPremium: string
    uniqueTransationID: string | null
    productSuggestionLogId: number
    additionalField: AdditionalField[]
}

export interface IProductMasterList {
    productid: string
    productname: string
    companyid: number
    comapnyname: string
}

export interface IPrevInsurer {
    id: number
    companyid: number
    companyname: string
    statuscode: string
    createdby?: string | null
    createdon?: Date | null
    updatedby?: string | null
    updatedon?: Date | null
    isdeleted: boolean
}

export interface IFilterCarInsurance {
    type?: string
    tenure?: string
    idv?: string
    customIDV?: number
    ncb?: string
    previousPolicyExpired?: string
    claiminPreviousPolicy?: string
    insurer?: string
}

export interface IOfferMotor {
    productID: string
    idvAmout: string | null
    minIDVAmout: string | null
    maxIDVAmount: string | null
    netPremium: string
    gst: string
    grossPremium: string
    uniqueTransationID: string | null
    finalPremium: string | null
    productSuggestionLogId: number
    additionalField: AdditionalField[]
}

export interface IProductSuggestionLog {
    productSuggestionLogId: number
    selectedProductId: string
    updateby: string
}

export interface VehicleModelData {
    vehicletypeid: number
    vehiclesubtypeid: number
    make: string
}
