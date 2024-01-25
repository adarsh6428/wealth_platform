import { AxiosResponse } from 'axios'
import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { useMutation, useQueries, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IAddMandate } from 'src/modules/mutualFunds'
import {
    EFundSetupSteps,
    IAddLeadContext,
    IClientInfo,
    TMandateFormSchema,
    useAddClientContext,
} from 'src/providers'
import {
    IAddMandateSignedForm,
    IBseClientDetails,
    IMinorClientDetails,
    Nullable,
} from 'src/utilities'
import { MFSetupFormContext } from './context'

export const MFSetupFormProvider: FC<PropsWithChildren> = ({ children }) => {
    const { setAddClientSuccess } = useAddClientContext()
    const [bseClientDetails, setBseClientDetails] = useState<
        IBseClientDetails | undefined
    >()
    const [mandateDetails, setMandateDetails] = useState<TMandateFormSchema>(
        {} as TMandateFormSchema
    )
    const [showMandateResult, setShowMandateResult] = useState(false)
    const [isFundSetupStatusOpen, setIsFundSetupStatusOpen] = useState(true)
    const [searchParam, setSearchParam] = useSearchParams()
    const [minorDetails, setMinorDetails] =
        useState<Nullable<IMinorClientDetails>>(null)
    const [jointAccountHolderDetails, setJointAccountHolderDetails] =
        useState<Nullable<IClientInfo[]>>(null)
    const [searchParams] = useSearchParams()
    const bseId = searchParams.get('bseId')
    const minorClientId = searchParams.get('minorClientId')

    const activeFundSetupStep = (searchParams.get('activeStep') ??
        EFundSetupSteps.accountSetup) as EFundSetupSteps

    const getEditStatus = () => {
        if (!bseClientDetails?.investingFor) return true

        if (bseClientDetails?.isCustomerAuthenticated) return true

        if (
            !bseClientDetails?.isCustomerAuthenticated &&
            searchParams.get('editAcc') === 'true'
        ) {
            return true
        }

        return false
    }
    const isEditInvestingAccount = getEditStatus()

    const toggleEditInvestingAccount = useCallback(
        (toggle?: boolean) => {
            const param = new URLSearchParams(searchParam)
            param.set(
                'editAcc',
                (toggle === undefined
                    ? !isEditInvestingAccount
                    : toggle
                ).toString()
            )
            setSearchParam(param)
        },
        [isEditInvestingAccount, searchParam, setSearchParam]
    )

    const setActiveFundSetupStep = useCallback(
        (step: EFundSetupSteps, additionalParams?: Record<string, string>) => {
            const param = new URLSearchParams(searchParam)
            param.set('activeStep', step)
            if (additionalParams) {
                Object.entries(additionalParams).forEach(([key, value]) => {
                    param.set(key, value)
                })
            }
            setSearchParam(param)
        },
        [searchParam, setSearchParam]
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
                !bseClientDetails.isNomineesAuthenticated &&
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

    const getBseClientDetails = useQuery(
        ['getBSEClientDetails', bseId],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getBSEClientDetails', { bseId: bseId ?? '' })
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IBseClientDetails
                setBseClientDetails(resData)
                // handleResetToLastStep(resData)
            },
            enabled: !!bseId,
            onError: (err) => {
                console.log(err)
            },
        }
    )

    const jointHolderData = [
        bseClientDetails?.jointLife1CustomerId,
        bseClientDetails?.jointLife2CustomerId,
    ]
    const getJointHolderDetails = useQueries(
        jointHolderData
            ?.filter((item) => !!item)
            .map((id) => ({
                queryKey: ['getCustomerDetails', id],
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
                                customerId !== resData.customerId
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
            },
        })
        return () => {
            setAddClientSuccess({
                callback: (data: IAddLeadContext['clientData']) => {},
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
            isFundSetupStatusOpen,
            setIsFundSetupStatusOpen,
            setBseClientDetails,
        }),
        [
            mandateDetails,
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
            isFundSetupStatusOpen,
            showMandateResult,
        ]
    )
    return (
        <MFSetupFormContext.Provider value={value}>
            {children}
        </MFSetupFormContext.Provider>
    )
}
