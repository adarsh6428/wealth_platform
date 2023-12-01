import { InfoOutlined } from '@mui/icons-material'
import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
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
    NomineeDetails,
} from './components'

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
    return (
        <Box>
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
                steps={fundSetupSteps.map((steps) => ({
                    label: steps,
                    value: steps,
                }))}
            />
            {activeFundSetupStep === EFundSetupSteps.accountSetup && (
                <MutualFundsAccountSetup />
            )}
            {activeFundSetupStep === EFundSetupSteps.fatcaRegistration && (
                <FatcaRegistration />
            )}
            {activeFundSetupStep === EFundSetupSteps.mandateRegistration && (
                <MandateRegistration />
            )}
            {activeFundSetupStep === EFundSetupSteps.nomineeDetails && (
                <NomineeDetails />
            )}
        </Box>
    )
}
