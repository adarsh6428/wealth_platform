import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { Nullable } from 'src/utilities'
import {
    IAddOnMasterList,
    IFilterCarInsurance,
    IMakeVehicleList,
    IMotorPremiumMasterList,
    IPrevInsurer,
    IProductMasterList,
    IProductSuggestionLog,
    IRTOMaster,
    IVehicleMasterList,
    VehicleModelData,
} from 'src/utilities/types/motorInsurance.types'

export const useVehicleMake = () => {
    const [makeVehicleList, setMakeVehicleList] =
        useState<Nullable<IMakeVehicleList[]>>(null)
    const { motor } = useParams()

    const getMakeMasterData = useQuery(
        ['getMakeMaster'],
        () =>
            authAxios.post(getApiUrl('getMakeMaster'), {
                vehicletypeid: motor === 'Car' ? 1 : 2,
                vehiclesubtypeid: motor === 'Car' ? 1 : 2,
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
    const { motor } = useParams()
    const getVehicleMasterData = useQuery(
        ['getVehicleMaster'],
        () =>
            authAxios.post(getApiUrl('getVehicleMaster'), {
                vehicletypeid: motor === 'Car' ? 1 : 2,
                vehiclesubtypeid: motor === 'Car' ? 1 : 2,
                make: searchParams.get('make') ?? '',
            }),
        {
            onSuccess: (res) => {
                setVehicleMasterList(res.data.response)
            },
            enabled: !vehicleMasterList,
        }
    )

    const getVehicleModel = useMutation(
        ['getVehicleMaster'],
        (dataObj: VehicleModelData) =>
            authAxios.post(getApiUrl('getVehicleMaster'), dataObj),
        {
            onSuccess: (res) => {
                setVehicleMasterList(res.data.response)
            },
        }
    )

    return {
        vehicleMasterList,
        getVehicleMasterData,
        getVehicleModel,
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

    const { motor } = useParams()
    const getAddOnMaster = useQuery(
        ['getAddOnMaster'],
        () =>
            authAxios.get(
                getApiUrl('getAddOnMaster', {
                    vehicleTypeId: motor === 'Car' ? '1' : '2',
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
    const [prevInsureList, setPrevInsureList] =
        useState<Nullable<IPrevInsurer[]>>(null)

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
    const { customerData } = useCustomerContext()

    const [addOnDialogOpen, setAddOnDialogOpen] = useState<boolean>(false)
    const [isFilterDialogOpen, setIsFilterDialogOpen] = useState<boolean>(false)

    const [filterCarInsurance, setFilterCarInsurance] =
        useState<Nullable<IFilterCarInsurance>>(null)
    const { motor } = useParams()
    const { addOnsFeature, vehicleData } = useMotorInsuranceContext()
    const getProductMaster = useQuery(
        ['getProductMaster', addOnsFeature, filterCarInsurance],
        () =>
            authAxios.get(
                getApiUrl('getProductMaster', {
                    vehicleTypeId: motor === 'Car' ? '1' : '2',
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
                                isFinalQuoteProceed: false,
                            })
                        return response.data.response
                    })
                )
                setMotorPremiumMasterList((prev) => [
                    ...(prev ?? []),
                    ...motorPremiumResponses,
                ])
            },
            enabled: !addOnDialogOpen && !isFilterDialogOpen,
        }
    )

    const getMotorPremiumMaster = useMutation(
        ['getMotorPremium'],
        (data: { productid: string; isFinalQuoteProceed: boolean }) => {
            const addonInput = addOnsFeature.map((key) => ({
                key,
                keyInput: '',
                value: '',
                keyCaption: '',
                keyTooltip: '',
                keyCategory: '',
                isApplicable: '',
                isMandatory: '',
                isSelected: '',
            }))

            return authAxios.post(getApiUrl('getMotorPremium'), {
                productID: data.productid,
                vehicletypeid: motor === 'Car' ? 1 : 2,
                vehiclesubtypeid: motor === 'Car' ? 1 : 2,
                vehicleID: `${vehicleData.vehicleid}`,
                policyType: filterCarInsurance?.type ?? '1',
                registrationNo: 'string',
                registrationDate: '04-06-2024',
                registrationYear: '2024',
                rtoCode: vehicleData.rtocode,
                idvAmount:
                    filterCarInsurance?.idv === 'Choose Yours'
                        ? `${filterCarInsurance?.customIDV}`
                        : filterCarInsurance?.idv,
                previousPolicyHasExpired: vehicleData.previousPolicyStatus,
                previousPolicyHasClaimed: vehicleData.claimsInPreviousPolicy,
                previousPolicyExpireTime: 'string',
                previousPolicyInsurerID: filterCarInsurance?.insurer ?? '',
                previosPolicyExpiryDate: vehicleData.policyExpireDate ?? '',
                previousPolicyNcbPercentage: filterCarInsurance?.ncb ?? '',
                previousPolicyType: 'string',
                tpStartDate: 'string',
                tpEndDate: 'string',
                policyTerm: '1',
                isFinalQuoteProceed: data.isFinalQuoteProceed ? '1' : '0',
                customerId: customerData?.customerId,
                addedBy: customerData?.assignedTo,
                addonInput,
            })
        }
    )

    const updateProductSuggestionsLog = useMutation(
        ['updateProductSuggestionLog'],
        (values: IProductSuggestionLog) =>
            authAxios.put(getApiUrl('updateProductSuggestionLog'), values)
    )

    return {
        getProductMaster,
        motorPremiumMasterList,
        addOnDialogOpen,
        setAddOnDialogOpen,
        setMotorPremiumMasterList,
        setFilterCarInsurance,
        isFilterDialogOpen,
        setIsFilterDialogOpen,
        filterCarInsurance,
        getMotorPremiumMaster,
        updateProductSuggestionsLog,
    }
}

interface QuotationPremiumDataObjectType {
    productName: string
    quotationNo: string
    productID: number
    netPremium: number
    gst: number
    grossPremium: number
    finalPremium: number
    additionalField: JsonValue
}

export const useMotorQuotationData = (quotationId: string) => {
    const [quotationPremiumData, setQuotationPremiumData] =
        useState<QuotationPremiumDataObjectType>()

    const getMotorQuotationData = useQuery(
        ['getAllBIValuesByQuotationId'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAllBIValuesByQuotationId', {
                    quotationId,
                })
            ),
        {
            onSuccess: (res) => {
                const Quotation = res.data.response.quotationdetailList?.[0]
                const newDataObj = {
                    productName: Quotation?.prodschemename,
                    quotationNo: Quotation?.quotationid,
                    productID: Quotation?.productid,
                    netPremium: Quotation?.netpremium,
                    gst: Quotation?.tax,
                    grossPremium: Quotation?.grossPremium,
                    finalPremium: Quotation?.premiumtocollect,
                    additionalField: convertKeysToLowercase(
                        JSON.parse(Quotation?.outputstring)
                    ),
                }
                setQuotationPremiumData(newDataObj)
            },
            enabled: !!quotationId && quotationId !== 'null',
        }
    )

    return {
        quotationPremiumData,
    }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JsonObject = { [key: string]: any }
type JsonArray = []
type JsonValue = JsonObject | JsonArray | string | number | boolean | null
function toLowerFirstLetter(str: string): string {
    return str.charAt(0).toLowerCase() + str.slice(1)
}
function convertKeysToLowercase(obj: JsonValue): JsonValue {
    if (Array.isArray(obj)) {
        return obj.map((item) => convertKeysToLowercase(item))
    }
    if (obj !== null && typeof obj === 'object') {
        return Object.keys(obj).reduce((acc: JsonObject, key: string) => {
            acc[toLowerFirstLetter(key)] = convertKeysToLowercase(obj[key])
            return acc
        }, {})
    }
    return obj
}
