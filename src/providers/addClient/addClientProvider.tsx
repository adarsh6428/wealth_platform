import { FC, PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IFormStepperProps } from 'src/components'
import { AddClientDialog } from 'src/modules/addClient'
import { AddClientContext, EAddClientSteps, IAddLeadContext } from './context'

export const AddClientProvider: FC<PropsWithChildren> = ({ children }) => {
    const [clientData, setClientData] = useState<IAddLeadContext['clientData']>(
        {
            aadhaarNo: '123456789012',
            panNo: 'ABCDE1234F',
            addresses: [],
            docs: [],
            emailId: 'kev@za.ls',
            firstName: 'Kevin',
            lastName: 'Zals',
            middleName: '',
            mobileNo: 9650674431,
            fullName: 'Kevin Zals',
            PermanentCommAddressSame: true,
            dateOfBirth: new Date('1999-07-02T00:00:00.000Z'),
            gender: 'M',
        }
    )

    const [searchParams, setSearchParams] = useSearchParams()
    const [formSteps, setFormSteps] = useState<
        IFormStepperProps<EAddClientSteps>['steps']
    >([
        { value: EAddClientSteps.kyc, label: 'KYC' },
        { value: EAddClientSteps.addDetail, label: 'Add. Details' },
        { value: EAddClientSteps.addDoc, label: 'Add. Docs' },
        { value: EAddClientSteps.declaration, label: 'Declarations' },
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
        }),
        [
            activeStep,
            clientData,
            formSteps,
            isAddClientOpen,
            setActiveStep,
            updateFormStepState,
        ]
    )
    return (
        <AddClientContext.Provider value={value}>
            {children}
            <AddClientDialog />
        </AddClientContext.Provider>
    )
}
