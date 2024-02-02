import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { useQuery } from 'react-query'
import { Outlet, useSearchParams } from 'react-router-dom'
import { IFormStepperProps } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { AddClientDialog } from 'src/modules/addClient'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import {
    AddClientContext,
    EAddClientSteps,
    IAddLeadContext,
    IClientInfo,
    IErrors,
} from './context'

export type addClientCallBack = {
    callback: (data: IAddLeadContext['clientData']) => void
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

    const [searchParams, setSearchParams] = useSearchParams()
    const { customerId, setCustomerId, isSkippingKyc, setIsSkippingKyc } =
        useCustomerStore()
    const formStepsArray = [
        { value: EAddClientSteps.kyc, label: 'KYC' },
        { value: EAddClientSteps.addDetail, label: 'Additional Details' },
        { value: EAddClientSteps.addDoc, label: 'Additional Documents' },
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
        { callback: (data: IAddLeadContext['clientData']) => {} }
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

    const reset = useCallback(() => {
        setClientData(null)
        setActiveStep(EAddClientSteps.kyc)
        setIsSkippingKyc(false)
        const urlParams = new URLSearchParams(searchParams)
        urlParams.delete('addClientStep')
        setCustomerId(null)
        setIsAddClientOpen(false)
        setSearchParams(urlParams)
    }, [
        searchParams,
        setActiveStep,
        setCustomerId,
        setSearchParams,
        setIsSkippingKyc,
    ])

    useEffect(() => {
        if (activeStep !== EAddClientSteps.kyc) {
            return
        }
        const isSkip = searchParams.get('isSkip')
        if (isSkip === 'true') {
            setIsSkippingKyc(true)
            setClientData({} as IClientInfo)
        } else {
            setIsSkippingKyc(false)
            setClientData(null)
        }
    }, [searchParams, activeStep, setIsSkippingKyc])

    useEffect(() => {
        if (
            activeStep === EAddClientSteps.addDetail &&
            !clientData &&
            !customerId
        ) {
            setActiveStep(EAddClientSteps.kyc)
        }
    }, [activeStep, clientData, customerId, setActiveStep])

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
        ]
    )

    return (
        <AddClientContext.Provider value={value}>
            <Outlet />
            <AddClientDialog />
        </AddClientContext.Provider>
    )
}
