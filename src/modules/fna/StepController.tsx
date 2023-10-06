import { FC, PropsWithChildren, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
    DebtDiagnosisForm,
    EmergencyFundForm,
    LifeInsuranceForm,
    SpendingHabitForm,
} from '.'
import { FinancialAppetiteForm } from './components/financialAppetite'
import { FnaIntro } from './components/fnaIntro'

interface Props {}

export const StepController: FC<PropsWithChildren<Props>> = () => {
    const { stepName } = useParams()
    const [showFnaIntro, setShowFnaIntro] = useState(true)
    useEffect(() => {
        setShowFnaIntro(true)
    }, [stepName])
    if (showFnaIntro) return <FnaIntro setShowFnaIntro={setShowFnaIntro} />
    return (
        <>
            {stepName === 'emergency-fund' ? <EmergencyFundForm /> : null}
            {stepName === 'debt-diagnosis' ? <DebtDiagnosisForm /> : null}
            {stepName === 'life-insurance' ? <LifeInsuranceForm /> : null}
            {stepName === 'spending-habits' ? <SpendingHabitForm /> : null}
            {stepName === 'financial-appetite' ? (
                <FinancialAppetiteForm />
            ) : null}
        </>
    )
}
