import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMotorInsuranceContext } from 'src/providers'
import { Nullable } from 'src/utilities'

interface IMakeVehicleList {
    displayTop: Nullable<boolean>
    make: string
}

interface IVehicleMasterList {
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

interface IRTOMaster {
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

interface IAddOnMasterList {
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

interface AdditionalField {
    keyName: string
    keyInput: string | null
    keyOutput: string
    keyCaption: string
    keyTooltip: string
    keyCategory: string
    isApplicable: string
    isMandatory: string
    isSelected: string
}

interface IMotorPremiumMasterList {
    productID: string
    idvAmout: string | null
    finalPremium: string | null
    minIDVAmout: string | null
    maxIDVAmount: string | null
    netPremium: string
    gst: string
    grossPremium: string
    uniqueTransationID: string | null
    additionalField: AdditionalField[]
}

interface IProductMasterList {
    productid: string
    productname: string
    companyid: number
    comapnyname: string
}

export const useVehicleMake = () => {
    const [makeVehicleList, setMakeVehicleList] =
        useState<Nullable<IMakeVehicleList[]>>(null)

    const getMakeMasterData = useQuery(
        ['getMakeMaster'],
        () =>
            authAxios.post(getApiUrl('getMakeMaster'), {
                vehicletypeid: 1,
                vehiclesubtypeid: 1,
            }),
        {
            onSuccess: (res) => {
                setMakeVehicleList(res.data.response)
            },
            enabled: !makeVehicleList,
        }
    )
    return {
        makeVehicleList,
        getMakeMasterData,
    }
}

export const useVehicleModel = () => {
    const [vehicleMasterList, setVehicleMasterList] =
        useState<Nullable<IVehicleMasterList[]>>(null)

    const [searchParams] = useSearchParams()

    const getVehicleMasterData = useQuery(
        ['getVehicleMaster'],
        () =>
            authAxios.post(getApiUrl('getVehicleMaster'), {
                vehicletypeid: 1,
                vehiclesubtypeid: 1,
                make: searchParams.get('make') ?? '',
            }),
        {
            onSuccess: (res) => {
                setVehicleMasterList(res.data.response)
            },
            enabled: !vehicleMasterList,
        }
    )
    return {
        vehicleMasterList,
    }
}

export const useVehicleRegistration = () => {
    const [rtoMasterList, setRtoMasterList] =
        useState<Nullable<IRTOMaster[]>>(null)

    const getRTOMasterFilters = useQuery(
        ['getRTOMaster'],
        () =>
            authAxios.get(
                getApiUrl('getRTOMaster', {
                    searchText: 'NA',
                })
            ),
        {
            onSuccess: (res) => {
                setRtoMasterList(res.data.response)
            },
            enabled: !rtoMasterList,
        }
    )

    return {
        rtoMasterList,
        getRTOMasterFilters,
    }
}

export const useVehicleAddOn = () => {
    const [addOnMasterList, setAddOnMasterList] =
        useState<Nullable<IAddOnMasterList[]>>(null)

    const getAddOnMaster = useQuery(
        ['getAddOnMaster'],
        () =>
            authAxios.get(
                getApiUrl('getAddOnMaster', {
                    vehicleTypeId: '1',
                })
            ),
        {
            onSuccess: (res) => {
                setAddOnMasterList(res.data.response)
            },
            enabled: !addOnMasterList,
        }
    )
    return {
        addOnMasterList,
    }
}

export const useVehicleFilter = () => {
    const [prevInsureList, setPrevInsureList] = useState()
    const getAddOnMaster = useQuery(
        ['getPreviousInsure'],
        () => authAxios.get(getApiUrl('getPreviousInsure')),
        {
            onSuccess: (res) => {
                setPrevInsureList(res.data.response)
            },
            enabled: !prevInsureList,
        }
    )
    return {
        prevInsureList,
    }
}

export const useVehicle = () => {
    const [motorPremiumMasterList, setMotorPremiumMasterList] =
        useState<Nullable<IMotorPremiumMasterList[]>>(null)

    const { vehicleData } = useMotorInsuranceContext()

    const getProductMaster = useQuery(
        ['getProductMaster'],
        () =>
            authAxios.get(
                getApiUrl('getProductMaster', {
                    vehicleTypeId: '1',
                })
            ),
        {
            onSuccess: async (res) => {
                const productMaster: IProductMasterList[] = res.data.response
                const motorPremiumResponses = await Promise.all(
                    productMaster.map(async (item) => {
                        const response =
                            await getMotorPremiumMaster.mutateAsync({
                                productid: item.productid,
                            })
                        return response.data.response
                    })
                )
                setMotorPremiumMasterList((prev) => [
                    ...(prev ?? []),
                    ...motorPremiumResponses,
                ])
            },
        }
    )

    const getMotorPremiumMaster = useMutation(
        ['getMotorPremium'],
        (data: { productid: string }) =>
            authAxios.post(getApiUrl('getMotorPremium'), {
                productID: data.productid,
                vehicleID: '10195',
                policyType: '1',
                registrationNo: 'string',
                registrationDate: '04-06-2024',
                registrationYear: '2024',
                rtoCode: vehicleData.rtocode,
                idvAmount: 'string',
                previousPolicyHasExpired: vehicleData.previousPolicyStatus,
                previousPolicyHasClaimed: vehicleData.claimsInPreviousPolicy,
                previousPolicyExpireTime: 'string',
                previousPolicyInsurerID: 'string',
                previosPolicyExpiryDate: 'string',
                previousPolicyNcbPercentage: 'string',
                previousPolicyType: 'string',
                tpStartDate: 'string',
                tpEndDate: 'string',
                addonInput: [
                    {
                        keyName: 'string',
                        keyInput: 'string',
                        keyOutput: 'string',
                        keyCaption: 'string',
                        keyTooltip: 'string',
                        keyCategory: 'string',
                        isApplicable: 'string',
                        isMandatory: 'string',
                        isSelected: 'string',
                    },
                ],
            })
    )

    return {
        motorPremiumMasterList,
    }
}
