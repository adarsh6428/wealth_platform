import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { useSearchParams } from 'react-router-dom'
import { IFormStepperProps } from 'src/components'
import { AddClientDialog } from 'src/modules/addClient'
import { AddClientContext, EAddClientSteps, IAddLeadContext } from './context'

export const AddClientProvider: FC<PropsWithChildren> = ({ children }) => {
    const [clientData, setClientData] =
        useState<IAddLeadContext['clientData']>(null)
    const [isSkippingKyc, setIsSkippingKyc] = useState(false)

    const [searchParams, setSearchParams] = useSearchParams()
    const [formSteps, setFormSteps] = useState<
        IFormStepperProps<EAddClientSteps>['steps']
    >([
        { value: EAddClientSteps.kyc, label: 'KYC' },
        { value: EAddClientSteps.addDetail, label: 'Add. Details' },
        { value: EAddClientSteps.addDoc, label: 'Add. Docs' },
        { value: EAddClientSteps.declaration, label: 'Declarations' },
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

    const [isAddClientOpen, setIsAddClientOpen] = useState(false)
    const activeStep = (searchParams.get('addClientStep') ??
        EAddClientSteps.kyc) as EAddClientSteps
    const setActiveStep = useCallback(
        (step: EAddClientSteps) => setSearchParams({ addClientStep: step }),
        [setSearchParams]
    )
    const [documentUrl, setDocumentUrl] = useState([{}])

    const setUploadedDocuments = useCallback((doc: string, label: string) => {
        setDocumentUrl((prev) => [...prev, { label, imageUrl: doc }])
    }, [])

    useEffect(() => {
        if (
            (activeStep === EAddClientSteps.addDetail ||
                activeStep === EAddClientSteps.declaration ||
                activeStep === EAddClientSteps.addDoc) &&
            !clientData
        ) {
            setActiveStep(EAddClientSteps.kyc)
        }
    }, [activeStep, clientData, setActiveStep])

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
        ]
    )
    return (
        <AddClientContext.Provider value={value}>
            {children}
            <AddClientDialog />
        </AddClientContext.Provider>
    )
}
