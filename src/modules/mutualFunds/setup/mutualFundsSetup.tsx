import { InfoOutlined } from '@mui/icons-material'
import { Box } from '@mui/material'
import { FormStepper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    EFundSetupSteps,
    useMutualFundsContext,
} from 'src/providers/mutualFunds'
import { MutualFundsSetupStatus } from '.'
import {
    FatcaRegistration,
    MandateRegistration,
    NomineeDetails,
} from './components'

export const fundSetupSteps = [
    'FATCA',
    'Mandate Registration',
    'Nominee Details',
] as EFundSetupSteps[]
export const FundSetupForm = () => {
    const {
        activeFundSetupStep,
        setActiveFundSetupStep,
        isMutualFundSetupComplete,
    } = useMutualFundsContext()

    return (
        <Box>
            <MutualFundsSetupStatus isPending={!isMutualFundSetupComplete} />
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlined />,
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
