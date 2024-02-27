import { Container } from '@mui/material'
import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import {
    EFundSetupSteps,
    useMFSetupFormContext,
} from 'src/providers/mutualFunds'
import { MutualFundsSetupStatus } from '.'
import { InvestingAccountWrapper } from './InvestingAccountWrapper'
import { FatcaRegistration, MandateRegistration } from './components'
import { NomineeWrapper } from './components/nominee'

export const fundSetupSteps = [
    'Investing Account Details',
    'Nominee Details',
    'Mandate Registration',
    'FATCA',
] as EFundSetupSteps[]
export const FundSetupForm = () => {
    const { activeFundSetupStep, setActiveFundSetupStep } =
        useMFSetupFormContext()
    const navigate = useNavigate()
    const [searchParam] = useSearchParams()
    const userType = searchParam.get('investingFor')
    const { isMobile } = useViewPort()

    const filteredFundSetupSteps = useMemo(() => {
        const userTypeSteps = {
            self: fundSetupSteps,
            minor: fundSetupSteps.filter(
                (step) => step !== EFundSetupSteps.nomineeDetails
            ),
            joint: fundSetupSteps,
        }

        return (
            userTypeSteps[userType as keyof typeof userTypeSteps] ??
            fundSetupSteps
        )
    }, [userType])

    return (
        <Container disableGutters={isMobile} sx={{ height: '100dvh' }}>
            <MutualFundsSetupStatus />

            {activeFundSetupStep === EFundSetupSteps.accountSetup && (
                <InvestingAccountWrapper />
            )}
            {activeFundSetupStep === EFundSetupSteps.nomineeDetails && (
                <NomineeWrapper />
            )}
            {activeFundSetupStep === EFundSetupSteps.fatcaRegistration && (
                <FatcaRegistration />
            )}
            {activeFundSetupStep === EFundSetupSteps.mandateRegistration && (
                <MandateRegistration />
            )}
        </Container>
    )
}
