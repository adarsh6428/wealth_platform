import { AxiosResponse } from 'axios'
import { FC, PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet, useParams, useSearchParams } from 'react-router-dom'
import { IFormStepperProps } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { IUploadedDocs, Nullable } from 'src/utilities'
import { useAgentOnboardStore } from '..'
import {
    AddAgentContext,
    EAddAgentSteps,
    IAddLeadContext,
    IErrors,
} from './context'

export type addAgentCallBack = {
    callback: (data: IAddLeadContext['AgentData']) => void
}
export type forwardActionCallback = {
    callback: () => void
}

interface AddAgentProviderProps extends PropsWithChildren {
    userType: 'agent' | 'client'
}

export const AddAgentProvider: FC<AddAgentProviderProps> = ({ userType }) => {
    const [AgentData, setAgentData] =
        useState<IAddLeadContext['AgentData']>(null)
    const [AgentManagerData, setAgentManagerData] =
        useState<IAddLeadContext['AgentData']>(null)
    const [apiError, setApiError] = useState<IErrors>({
        isError: false,
        errorMessage: '',
        errors: [],
    })
    const [isDeclarationsOpen, setIsDeclarationsOpen] = useState(false)
    const [searchParams, setSearchParams] = useSearchParams()
    const customerId = searchParams.get('id')
    const [uploadedDocs, setUploadedDocs] = useState<Nullable<IUploadedDocs>>({
        customerId,
    })
    const formStepsArray = [
        { value: EAddAgentSteps.kyc, label: 'KYC' },
        // { value: EAddAgentSteps.addDetail, label: 'Additional Details' },
        // { value: EAddAgentSteps.addDoc, label: 'Additional Documents' },
        { value: EAddAgentSteps.addBankAccounts, label: 'Bank Details' },
    ]
    const agentFormStepsArray = [
        { value: EAddAgentSteps.kyc, label: 'KYC' },
        // { value: EAddAgentSteps.addDetail, label: 'Additional Details' },
        // { value: EAddAgentSteps.addDoc, label: 'Additional Documents' },
        { value: EAddAgentSteps.addBankAccounts, label: 'Bank Details' },
        { value: EAddAgentSteps.aboutYou, label: 'More about you' },
    ]
    const [formSteps, setFormSteps] =
        useState<IFormStepperProps<EAddAgentSteps>['steps']>(
            agentFormStepsArray
        )

    const [addAgentSuccess, setAddAgentSuccess] = useState<addAgentCallBack>({
        callback: (data: IAddLeadContext['AgentData']) => {},
    })

    const [forwardAction, setForwardAction] = useState<forwardActionCallback>({
        callback: () => {},
    })
    const { userId } = useParams()
    const { loggedInData: agentLoggedInData } = useAgentOnboardStore()

    const getAgentDetails = useQuery(
        ['getAgentUserDetailContext'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: userId ?? '',
                    searchType: 'USERID',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentData(res.data.response)
            },
            onError: (error) => {
                console.error(error)
            },
            enabled: !!userId && userId === agentLoggedInData?.userid,
        }
    )
    console.log(AgentData, AgentManagerData)

    const getAgentManagerDetails = useQuery(
        ['getAgentUserManagerDetailContext'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: AgentData?.assignedTo ?? '',
                    searchType: 'USERID',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentManagerData(res.data.response)
            },
            onError: (error) => {
                console.error(error)
            },
            enabled:
                !!userId &&
                userId === agentLoggedInData?.userid &&
                !!AgentData?.assignedTo,
        }
    )
    // console.log(AgentData)

    const updateFormStepState = useCallback(
        (
            step: EAddAgentSteps,
            state: IFormStepperProps<EAddAgentSteps>['steps'][0]['state']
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

    const [isAddAgentOpen, setIsAddAgentOpen] = useState(false)
    const activeStep = (searchParams.get('addAgentStep') ??
        EAddAgentSteps.kyc) as EAddAgentSteps
    const setActiveStep = useCallback(
        (step: EAddAgentSteps, additionalParams?: Record<string, string>) => {
            const param = new URLSearchParams(searchParams)
            param.set('addAgentStep', step)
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
        setAgentData(null)
        setAgentManagerData(null)
        setActiveStep(EAddAgentSteps.kyc)
        const urlParams = new URLSearchParams(searchParams)
        urlParams.delete('addAgentStep')
        setIsAddAgentOpen(false)
        setSearchParams(urlParams)
    }, [searchParams, setActiveStep, setSearchParams])
    // useEffect(() => {
    //     if (
    //         // activeStep === EAddAgentSteps.addDetail &&
    //         !AgentData &&
    //         !customerId
    //     ) {
    //         setActiveStep(EAddAgentSteps.kyc)
    //     }
    // }, [activeStep, AgentData, customerId, setActiveStep])

    const value = useMemo(
        () => ({
            userType,
            isAddAgentOpen,
            setIsAddAgentOpen,
            activeStep,
            setActiveStep,
            formSteps,
            updateFormStepState,
            AgentData,
            setAgentData,
            AgentManagerData,
            setAgentManagerData,
            setUploadedDocuments,
            documentUrl,

            apiError,
            setApiError,
            updateErrorMessage,
            updateErrors,
            isDeclarationsOpen,
            setIsDeclarationsOpen,
            addAgentSuccess,
            setAddAgentSuccess,
            reset,
            forwardAction,
            setForwardAction,
            uploadedDocs,
            setUploadedDocs,
        }),
        [
            userType,
            isAddAgentOpen,
            activeStep,
            setActiveStep,
            formSteps,
            updateFormStepState,
            AgentData,
            AgentManagerData,
            setUploadedDocuments,
            documentUrl,
            apiError,
            updateErrorMessage,
            updateErrors,
            isDeclarationsOpen,
            addAgentSuccess,
            reset,
            forwardAction,
            uploadedDocs,
        ]
    )

    return (
        <AddAgentContext.Provider value={value}>
            <Outlet />
        </AddAgentContext.Provider>
    )
}
