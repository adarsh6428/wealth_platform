import { AxiosPromise, AxiosResponse } from 'axios'
import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { IFormStepperProps } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { AddClientDialog } from 'src/modules/addClient'
import {
    AddClientContext,
    EAddClientSteps,
    IAddLeadContext,
    IErrors,
} from './context'

export const AddClientProvider: FC<PropsWithChildren> = ({ children }) => {
    const [clientData, setClientData] =
        useState<IAddLeadContext['clientData']>(null)
    const [isSkippingKyc, setIsSkippingKyc] = useState(false)
    const [apiError, setApiError] = useState<IErrors>({
        isError: false,
        errorMessage: '',
        errors: [],
    })
    const [isDeclarationsOpen, setIsDeclarationsOpen] = useState(false)

    const [searchParams, setSearchParams] = useSearchParams()
    const customerId = searchParams.get('id')
    const [formSteps, setFormSteps] = useState<
        IFormStepperProps<EAddClientSteps>['steps']
    >([
        { value: EAddClientSteps.kyc, label: 'KYC' },
        { value: EAddClientSteps.addDetail, label: 'Additional Details' },
        { value: EAddClientSteps.addDoc, label: 'Additional Documents' },
        { value: EAddClientSteps.addBankAccounts, label: 'Bank Details' },
        { value: EAddClientSteps.userCreated, label: 'User Created' },
    ])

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

    useEffect(() => {
        if (activeStep === EAddClientSteps.addDetail && !clientData) {
            setActiveStep(EAddClientSteps.kyc)
        }
    }, [activeStep, clientData, setActiveStep])

    const getCustomer = useQuery(
        ['getCustomerDetails'],
        (): Promise<AxiosResponse | null> => {
            if (customerId) {
                return authAxios.get(
                    getApiUrl('getCustomerDetails', { customerId })
                )
            }
            return Promise.resolve(null)
        },
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setClientData(resData)
            },
            onError: (err) => console.log(err),
            enabled: activeStep === EAddClientSteps.userCreated,
        }
    )

    const value = useMemo(
        () => ({
            isAddClientOpen,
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
        }),
        [
            isAddClientOpen,
            activeStep,
            setActiveStep,
            formSteps,
            updateFormStepState,
            clientData,
            setUploadedDocuments,
            documentUrl,
            isSkippingKyc,
            apiError,
            updateErrorMessage,
            updateErrors,
            isDeclarationsOpen,
        ]
    )

    useEffect(() => {
        if (activeStep === EAddClientSteps.addDetail && !clientData) {
            setActiveStep(EAddClientSteps.kyc)
        }
    }, [activeStep, clientData, setActiveStep])
    return (
        <AddClientContext.Provider value={value}>
            {children}
            <AddClientDialog />
        </AddClientContext.Provider>
    )
}
