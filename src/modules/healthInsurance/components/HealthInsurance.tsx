import { Box } from '@mui/material'
import { HealthInsuranceSteps, useHealthContext } from 'src/providers/health'
import { CustomiseHealthPlan } from './CustomiseHealthPlan'
import { HealthInsuranceOffers } from './HealthInsuranceOffers'
import { HealthPlanDetails } from './HealthPlanDetails'
import { PremiumBreakup } from './PremiumBreakup'

export const HealthInsurance = () => {
    const { activeStep } = useHealthContext()

    return (
        <Box>
            {activeStep === HealthInsuranceSteps.offersList && (
                <HealthInsuranceOffers />
            )}
            {activeStep === HealthInsuranceSteps.planDetails && (
                <HealthPlanDetails />
            )}
            {activeStep === HealthInsuranceSteps.customisePlan && (
                <CustomiseHealthPlan />
            )}
            {activeStep === HealthInsuranceSteps.premiumBreakup && (
                <PremiumBreakup />
            )}
        </Box>
    )
}
