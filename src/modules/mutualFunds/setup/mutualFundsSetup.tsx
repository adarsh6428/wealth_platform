import { InfoOutlined } from '@mui/icons-material'
import { Stack } from '@mui/material'
import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { FormStepper, Header } from 'src/components'
import {
    EFundSetupSteps,
    useMutualFundsContext,
} from 'src/providers/mutualFunds'
import { MutualFundsSetupStatus } from '.'
import {
    FatcaRegistration,
    MandateRegistration,
    MutualFundsAccountSetup,
} from './components'
import { NomineeWrapper } from './components/nominee'

export const fundSetupSteps = [
    'Investing Account Details',
    'Nominee Details',
    'Mandate Registration',
    'FATCA',
] as EFundSetupSteps[]
export const FundSetupForm = () => {
    const {
        activeFundSetupStep,
        setActiveFundSetupStep,
        isMutualFundSetupComplete,
    } = useMutualFundsContext()
    const navigate = useNavigate()
    const [searchParam] = useSearchParams()
    const userType = searchParam.get('investingFor')
    const BseId = searchParam.get('bseId')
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
        <Stack height="100dvh">
            <MutualFundsSetupStatus isPending={!isMutualFundSetupComplete} />
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    text: {
                        title: 'Mutual Fund Setup',
                        subtitle: 'Rohan Vikram Sharma',
                    },
                }}
            />
            <FormStepper
                showControls
                variant="secondary"
                onChange={(step: EFundSetupSteps) =>
                    setActiveFundSetupStep(step)
                }
                activeStep={activeFundSetupStep}
                steps={filteredFundSetupSteps.map((step) => ({
                    label: step,
                    value: step,
                }))}
                disableNext
                // disableNext={!BseId}
            />
            {activeFundSetupStep === EFundSetupSteps.accountSetup && (
                <MutualFundsAccountSetup />
            )}
            {activeFundSetupStep === EFundSetupSteps.nomineeDetails && (
                <NomineeWrapper />
            )}
            {activeFundSetupStep === EFundSetupSteps.mandateRegistration && (
                <MandateRegistration />
            )}
            {activeFundSetupStep === EFundSetupSteps.fatcaRegistration && (
                <FatcaRegistration />
            )}
        </Stack>
    )
}
