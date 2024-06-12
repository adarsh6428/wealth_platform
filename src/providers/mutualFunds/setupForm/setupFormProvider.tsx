import { AxiosResponse } from 'axios'
import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { useMutation, useQueries, useQuery, useQueryClient } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IAddMandate } from 'src/modules/mutualFunds'
import {
    EFundSetupSteps,
    IClientInfo,
    useAddClientContext,
} from 'src/providers'
import {
    IAddMandateSignedForm,
    IBseClientDetails,
    IBseClientOption,
    IMinorClientDetails,
    Nullable,
    TMandateFormSchema,
} from 'src/utilities'
import { MFSetupFormContext } from './context'

export const MFSetupFormProvider: FC<PropsWithChildren> = ({ children }) => {
    const { setAddClientSuccess } = useAddClientContext()
    const [bseClientDetails, setBseClientDetails] = useState<
        IBseClientDetails | undefined
    >()
    const [bseClientOptions, setBseClientOptions] =
        useState<Nullable<IBseClientOption[]>>(null)
    const [mandateDetails, setMandateDetails] = useState<TMandateFormSchema>(
        {} as TMandateFormSchema
    )
    const [openNomineeAuthentication, setOpenNomineeAuthentication] =
        useState<boolean>(false)
    const [showMandateResult, setShowMandateResult] = useState(false)

    const { customerId } = useParams()
    const [searchParam, setSearchParam] = useSearchParams()
    const [minorDetails, setMinorDetails] =
        useState<Nullable<IMinorClientDetails>>(null)
    const [jointAccountHolderDetails, setJointAccountHolderDetails] =
        useState<Nullable<IClientInfo[]>>(null)
    const [availableJointHolders, setAvailableJointHolders] = useState<
        Record<string, IClientInfo>
    >({})
    const [availableMinorHolders, setAvailableMinorHolders] = useState<
        Record<string, IClientInfo>
    >({})
    const [searchParams] = useSearchParams()
    const bseId = searchParams.get('bseId')
    const minorClientId = searchParams.get('minorClientId')
    const investingType = searchParams.get('investingFor')

    const isFundSetupStatusOpen = searchParams.get('stat') !== 'false'
    const toggleIsSetupStatusOpen = useCallback(
        (
            toggle?: boolean,
            additionalParams?: Record<string, string>,
            options?: { replace?: boolean }
        ) => {
            const param = new URLSearchParams(searchParam)
            param.set(
                'stat',
                toggle === undefined
                    ? (!isFundSetupStatusOpen).toString()
                    : toggle.toString()
            )
            if (additionalParams) {
                Object.entries(additionalParams).forEach(([key, value]) => {
                    param.set(key, value)
                })
            }
            setSearchParam(param, options)
        },
        [isFundSetupStatusOpen, searchParam, setSearchParam]
    )

    const activeFundSetupStep = (searchParams.get('activeStep') ??
        EFundSetupSteps.accountSetup) as EFundSetupSteps

    const getEditStatus = () => {
        if (!bseClientDetails?.investingFor) return true

        if (searchParam.get('editAcc') === 'true') return true

        return false
    }
    const isEditInvestingAccount = getEditStatus()

    const toggleEditInvestingAccount = useCallback(
        (toggle?: boolean, options?: { replace?: boolean }) => {
            const param = new URLSearchParams(searchParam)
            param.set(
                'editAcc',
                (toggle === undefined
                    ? !isEditInvestingAccount
                    : toggle
                ).toString()
            )
            setSearchParam(param, options)
        },
        [isEditInvestingAccount, searchParam, setSearchParam]
    )

    const setActiveFundSetupStep = useCallback(
        (
            step: EFundSetupSteps,
            additionalParams?: Record<string, string>,
            options?: { replace?: boolean }
        ) => {
            const param = new URLSearchParams(searchParam)
            if (
                !searchParams.get('bseId') &&
                bseClientDetails?.bseRegistrationId
            ) {
                param.set('bseId', bseClientDetails?.bseRegistrationId)
            }
            param.set('activeStep', step)
            if (additionalParams) {
                Object.entries(additionalParams).forEach(([key, value]) => {
                    param.set(key, value)
                })
            }
            setSearchParam(param, options)
        },
        [
            bseClientDetails?.bseRegistrationId,
            searchParam,
            searchParams,
            setSearchParam,
        ]
    )

    const handleResetToLastStep = useCallback(
        (bseClientDetails: IBseClientDetails) => {
            if (
                bseClientDetails.nominees.length &&
                !bseClientDetails.isCustomerAuthenticated
            ) {
                setActiveFundSetupStep(EFundSetupSteps.accountSetup)
                return
            }
            if (
                !bseClientDetails.isNomineeAuthenticated &&
                bseClientDetails.investingFor.toLowerCase() !== 'minor'
            ) {
                setActiveFundSetupStep(EFundSetupSteps.nomineeDetails)
                return
            }
            if (!bseClientDetails.isFatcDeclarationDone) {
                setActiveFundSetupStep(EFundSetupSteps.fatcaRegistration)
                return
            }
            if (!bseClientDetails.isMandateRegistrationDone) {
                setActiveFundSetupStep(EFundSetupSteps.mandateRegistration)
            }
        },
        [setActiveFundSetupStep]
    )

    const queryClient = useQueryClient()
    const getBseClientDetails = useQuery(
        ['getBSEClientDetails', bseId],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getBSEClientDetails', { bseId: bseId ?? '' })
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IBseClientDetails
                const eligibleFatcaDeclarationCustomerIds = // added for minor setup- should be handled at backend ideally
                    resData.eligibleFatcaDeclarationCustomerIds.includes(
                        customerId ?? ''
                    )
                        ? resData.eligibleFatcaDeclarationCustomerIds
                        : [
                              ...resData.eligibleFatcaDeclarationCustomerIds,
                              customerId ?? '',
                          ]
                setBseClientDetails({
                    ...resData,
                    eligibleFatcaDeclarationCustomerIds,
                })
                // if (
                //     resData?.registeredOnBse &&
                //     bseClientDetails?.bseRegistrationId
                // ) {
                //     queryClient.refetchQueries('getMandateDetailsFromBSEId')
                // }
                // handleResetToLastStep(resData)
            },
            enabled: !!bseId,
            onError: (err) => {
                console.log(err)
            },
        }
    )
    const getBSEClientDetailsByCustomerId = useQuery(
        ['getBseDetails', customerId, investingType],
        () =>
            authAxios.get(
                getApiUrl('getBseDetails', {
                    customerId: customerId ?? '',
                    investingType: investingType?.toUpperCase() ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setBseClientOptions(res.data.response)
            },
            enabled:
                !!customerId &&
                (investingType?.toLowerCase() === 'joint' ||
                    investingType?.toLowerCase() === 'minor'),
        }
    )

    const jointHolderData = [
        bseClientDetails?.jointLife1CustomerId,
        bseClientDetails?.jointLife2CustomerId,
    ].filter((item) => !!item)
    const getJointHolderDetails = useQueries(
        jointHolderData.map((id) => ({
            queryKey: ['getCustomerDetails-mf', id],
            queryFn: (): Promise<AxiosResponse> =>
                authAxios.get(
                    getApiUrl('getCustomerDetails', {
                        customerId: id ?? '',
                    })
                ),
            onSuccess: (res: AxiosResponse) => {
                const resData = res?.data?.response as IClientInfo
                setJointAccountHolderDetails((prev) => {
                    if (!prev) return [resData]
                    const filteredData = prev.filter(
                        ({ customerId }) =>
                            customerId !== resData.customerId &&
                            jointHolderData.includes(customerId)
                    )
                    return [...filteredData, resData]
                })
            },
            enabled:
                !!bseClientDetails?.jointLife1CustomerId ||
                !!bseClientDetails?.jointLife2CustomerId,
        }))
    )

    useEffect(() => {
        setAddClientSuccess({
            callback: (data: Nullable<IClientInfo>) => {
                if (!data) return
                setJointAccountHolderDetails((prev) => {
                    if (!prev) return [data]
                    return [...prev, data]
                })
                // setAvailableJointHolders((prev) => ({
                //     ...prev,
                //     [data.customerId ?? '']: data,
                // }))
            },
        })
        return () => {
            setAddClientSuccess({
                callback: null,
            })
        }
    }, [setAddClientSuccess])

    const getMinorCustomer = useQuery(
        ['getCustomerDetails', minorClientId],
        () =>
            authAxios.get(
                getApiUrl('getCustomerDetails', {
                    customerId:
                        minorClientId ??
                        bseClientDetails?.minorCustomerId ??
                        '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setMinorDetails(resData)
            },
            onError: (err) => console.log(err),
            enabled: !!minorClientId || !!bseClientDetails?.minorCustomerId,
        }
    )
    const addMandate = useMutation(
        ['addMandate'],
        (data: IAddMandate) => authAxios.post(getApiUrl('addMandate'), data),
        {
            onSuccess: () => {
                getBseClientDetails.refetch()
            },
        }
    )

    const uploadPhysicalMandate = useMutation(
        ['uploadPhysicalMandateForm'],
        (data: IAddMandateSignedForm) =>
            authAxios.post(getApiUrl('uploadPhysicalMandateForm'), data)
    )

    const bseOptions =
        bseClientOptions?.filter(
            ({ investingFor }) => investingFor?.toUpperCase() === 'JOINT'
        ) ?? []
    const jointHolders = bseOptions?.flatMap(
        ({ jointLife1CustomerId, jointLife2CustomerId }) =>
            [jointLife1CustomerId, jointLife2CustomerId].filter(Boolean)
    )

    const jointHolderIds = Array.from(new Set(jointHolders))
    const getAvailableJointHolderDetails = useQueries(
        jointHolderIds.map((id) => ({
            queryKey: ['getCustomerDetails', id, 'jointHolder'],
            queryFn: (): Promise<AxiosResponse> =>
                authAxios.get(
                    getApiUrl('getCustomerDetails', {
                        customerId: id ?? '',
                    })
                ),
            onSuccess: (res: AxiosResponse) => {
                const resData = res?.data?.response as IClientInfo
                setAvailableJointHolders((prev) => ({
                    ...prev,
                    [resData?.customerId ?? '']: resData,
                }))
            },
            enabled:
                !!jointHolderIds.length &&
                !availableJointHolders[id ?? ''] &&
                investingType?.toLowerCase() === 'joint',
        }))
    )

    const bseOptionForMinor =
        bseClientOptions?.filter(
            ({ investingFor }) => investingFor?.toUpperCase() === 'MINOR'
        ) ?? []

    const minorHolders = bseOptionForMinor?.flatMap(({ minorCustomerId }) =>
        [minorCustomerId].filter(Boolean)
    )

    const minorHolderIds = Array.from(new Set(minorHolders))
    const getAvailableMinorHolderDetails = useQueries(
        minorHolderIds.map((id) => ({
            queryKey: ['getCustomerDetails', id, 'minorHolder'],
            queryFn: (): Promise<AxiosResponse> =>
                authAxios.get(
                    getApiUrl('getCustomerDetails', {
                        customerId: id ?? '',
                    })
                ),
            onSuccess: (res: AxiosResponse) => {
                const resData = res?.data?.response as IClientInfo
                setAvailableMinorHolders((prev) => ({
                    ...prev,
                    [resData?.customerId ?? '']: resData,
                }))
            },
            enabled:
                !!minorHolderIds.length &&
                !availableMinorHolders[id ?? ''] &&
                investingType?.toLowerCase() === 'minor',
        }))
    )

    const value = useMemo(
        () => ({
            mandateDetails,
            setMandateDetails,
            showMandateResult,
            setShowMandateResult,
            getBseClientDetails,
            isEditInvestingAccount,
            toggleEditInvestingAccount,
            getMinorCustomer,
            bseClientDetails,
            minorDetails,
            setMinorDetails,
            jointAccountHolderDetails,
            setJointAccountHolderDetails,
            addMandate,
            uploadPhysicalMandate,
            activeFundSetupStep,
            setActiveFundSetupStep,
            toggleIsSetupStatusOpen,
            setBseClientDetails,
            openNomineeAuthentication,
            setOpenNomineeAuthentication,
            bseClientOptions,
            availableJointHolders,
            setAvailableJointHolders,
            availableMinorHolders,
            setAvailableMinorHolders,
        }),
        [
            mandateDetails,
            showMandateResult,
            getBseClientDetails,
            isEditInvestingAccount,
            toggleEditInvestingAccount,
            getMinorCustomer,
            bseClientDetails,
            minorDetails,
            jointAccountHolderDetails,
            addMandate,
            uploadPhysicalMandate,
            activeFundSetupStep,
            setActiveFundSetupStep,
            toggleIsSetupStatusOpen,
            openNomineeAuthentication,
            bseClientOptions,
            availableJointHolders,
            availableMinorHolders,
        ]
    )
    return (
        <MFSetupFormContext.Provider value={value}>
            {children}
        </MFSetupFormContext.Provider>
    )
}
