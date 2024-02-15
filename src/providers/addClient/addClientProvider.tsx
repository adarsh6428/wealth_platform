import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { useQuery } from 'react-query'
import { Outlet, useLocation, useSearchParams } from 'react-router-dom'
import { IFormStepperProps } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { AddClientDialog } from 'src/modules/addClient'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import { IArtifacts } from 'src/utilities'
import {
    AddClientContext,
    EAddClientSteps,
    IAddLeadContext,
    IErrors,
} from './context'

export type addClientCallBack = {
    callback: null | ((data: IAddLeadContext['clientData']) => void)
}
export type forwardActionCallback = {
    callback: () => void
}

interface AddClientProviderProps extends PropsWithChildren {
    userType: 'agent' | 'client'
}

export const AddClientProvider: FC<AddClientProviderProps> = ({ userType }) => {
    const [clientData, setClientData] =
        useState<IAddLeadContext['clientData']>(null)
    const [apiError, setApiError] = useState<IErrors>({
        isError: false,
        errorMessage: '',
        errors: [],
    })
    const [isDeclarationsOpen, setIsDeclarationsOpen] = useState(false)
    const [isStepperNextDisable, setIsStepperNextDisable] =
        useState<boolean>(false)
    const location = useLocation()
    const { pathname } = location
    const [searchParams, setSearchParams] = useSearchParams()
    const { customerId, setCustomerId, isSkippingKyc, setIsSkippingKyc } =
        useCustomerStore()
    const formStepsArray = [
        { value: EAddClientSteps.kyc, label: 'KYC' },
        { value: EAddClientSteps.personalDetails, label: 'Personal Details' },
        { value: EAddClientSteps.addDoc, label: 'Documents' },
        { value: EAddClientSteps.addBankAccounts, label: 'Bank Details' },
        { value: EAddClientSteps.userCreated, label: 'User Created' },
    ]
    const agentFormStepsArray = [
        { value: EAddClientSteps.kyc, label: 'KYC' },
        // { value: EAddClientSteps.addDetail, label: 'Additional Details' },
        { value: EAddClientSteps.addDoc, label: 'Additional Documents' },
        { value: EAddClientSteps.addBankAccounts, label: 'Bank Details' },
        { value: EAddClientSteps.userCreated, label: 'User Created' },
    ]
    const [formSteps, setFormSteps] = useState<
        IFormStepperProps<EAddClientSteps>['steps']
    >(userType === 'client' ? formStepsArray : agentFormStepsArray)

    const [addClientSuccess, setAddClientSuccess] = useState<addClientCallBack>(
        { callback: null }
    )

    const [forwardAction, setForwardAction] = useState<forwardActionCallback>({
        callback: () => {},
    })

    const getCustomer = useQuery(
        ['getCustomerDetails', customerId],
        () =>
            authAxios.get(
                getApiUrl('getCustomerDetails', {
                    customerId: customerId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setClientData(resData)
            },
            onError: (err) => console.log(err),
            enabled: !!customerId,
        }
    )

    const updateFormStepState = useCallback(
        (
            step: EAddClientSteps,
            state: IFormStepperProps<EAddClientSteps>['steps'][0]['state']
        ) => {
            setFormSteps((prev) =>
                prev.map((item) => {
                    if (item.value === step) {
                        return { ...item, state }
                    }
                    return item
                })
            )
        },
        []
    )

    const updateErrorMessage = useCallback((message: string) => {
        setApiError({
            isError: true,
            errorMessage: message,
            errors: [],
        })
        // toast(message)
    }, [])

    const updateErrors = useCallback((errors: string[][]) => {
        setApiError({
            isError: true,
            errorMessage: '',
            errors,
        })
    }, [])

    const [isAddClientOpen, setIsAddClientOpen] = useState(false)
    const activeStep = (searchParams.get('addClientStep') ??
        EAddClientSteps.kyc) as EAddClientSteps
    const setActiveStep = useCallback(
        (step: EAddClientSteps, additionalParams?: Record<string, string>) => {
            const param = new URLSearchParams(searchParams)
            param.set('addClientStep', step)
            if (additionalParams) {
                Object.entries(additionalParams).map(([key, value]) =>
                    param.set(key, value)
                )
            }
            setSearchParams(param)
        },
        [searchParams, setSearchParams]
    )
    const [documentUrl, setDocumentUrl] = useState([{}])

    const setUploadedDocuments = useCallback((doc: string, label: string) => {
        setDocumentUrl((prev) => [...prev, { label, imageUrl: doc }])
    }, [])

    const requiredDocsFormat = useMemo(
        () =>
            clientData?.requiredDocs?.reduce((acc: IArtifacts[], current) => {
                const foundSubtypeObj = acc.find(
                    (obj) => obj.subtypevalue === current.subtypevalue
                )
                if (foundSubtypeObj) {
                    const result = acc.map((obj) => {
                        if (obj.subtypevalue === current.subtypevalue) {
                            return {
                                ...obj,
                                type: [...obj.type, current.type],
                            }
                        }
                        return obj
                    })
                    return result
                }
                return [...acc, { ...current, type: [current.type] }]
            }, []),
        [clientData]
    )

    const reset = useCallback(() => {
        setClientData(null)
        setActiveStep(EAddClientSteps.kyc)
        setIsSkippingKyc(false)
        setCustomerId(null)
        setIsAddClientOpen(false)
        if (pathname.includes('/setupForm')) {
            searchParams.delete('isSkip')
            searchParams.delete('id')
            searchParams.delete('addClientStep')
            setSearchParams(searchParams, { replace: true })
            return
        }
        setSearchParams({}, { replace: true })
    }, [
        setActiveStep,
        setIsSkippingKyc,
        setCustomerId,
        pathname,
        setSearchParams,
        searchParams,
    ])

    useEffect(() => {
        if (
            activeStep !== EAddClientSteps.kyc &&
            activeStep !== EAddClientSteps.personalDetails &&
            !customerId
        ) {
            return
        }
        const isSkip = searchParams.get('isSkip')
        if (isSkip === 'true') {
            setIsSkippingKyc(true)
            // setClientData({} as IClientInfo)
        } else {
            setIsSkippingKyc(false)
            // setClientData(null)
        }
    }, [searchParams, activeStep, setIsSkippingKyc, customerId])

    const profilePhoto = useMemo(
        () =>
            clientData?.docs?.find((doc) => doc.shortname === 'CPHO')
                ?.docpath ?? '/assets/icons/addUserIcon.svg',
        [clientData]
    )

    // useEffect(() => {
    //     if (
    //         activeStep === EAddClientSteps.personalDetails &&
    //         !clientData &&
    //         !customerId
    //     ) {
    //         setActiveStep(EAddClientSteps.kyc)
    //     }
    // }, [activeStep, clientData, customerId, setActiveStep])

    const value = useMemo(
        () => ({
            userType,
            isAddClientOpen,
            isStepperNextDisable,
            setIsAddClientOpen,
            activeStep,
            setActiveStep,
            formSteps,
            updateFormStepState,
            clientData,
            setClientData,
            setUploadedDocuments,
            documentUrl,
            isSkippingKyc,
            setIsSkippingKyc,
            apiError,
            setApiError,
            updateErrorMessage,
            updateErrors,
            isDeclarationsOpen,
            setIsDeclarationsOpen,
            addClientSuccess,
            setAddClientSuccess,
            reset,
            forwardAction,
            setForwardAction,
            setIsStepperNextDisable,
            requiredDocsFormat,
            profilePhoto,
        }),
        [
            userType,
            isAddClientOpen,
            isStepperNextDisable,
            activeStep,
            setActiveStep,
            formSteps,
            updateFormStepState,
            clientData,
            setUploadedDocuments,
            documentUrl,
            isSkippingKyc,
            setIsSkippingKyc,
            apiError,
            updateErrorMessage,
            updateErrors,
            isDeclarationsOpen,
            addClientSuccess,
            reset,
            forwardAction,
            requiredDocsFormat,
            profilePhoto,
        ]
    )

    return (
        <AddClientContext.Provider value={value}>
            <Outlet />
            <AddClientDialog />
        </AddClientContext.Provider>
    )
}
