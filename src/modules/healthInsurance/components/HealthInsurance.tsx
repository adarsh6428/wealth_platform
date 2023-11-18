import { Box } from '@mui/material'
import { useViewPort } from 'src/hooks'
import {
    HealthInsuranceSteps,
    useHealthContext,
} from 'src/providers/health/context'
import { CustomiseHealthPlan } from './CustomiseHealthPlan'
import { HealthInsuranceOffers } from './HealthInsuranceOffers'
import { HealthPlanDetails } from './HealthPlanDetails'
import { PremiumBreakup } from './PremiumBreakup'

export const HealthInsurance = () => {
    const { isDesktop } = useViewPort()
    const { activeStep } = useHealthContext()

    return (
        <Box mb={isDesktop ? 0 : 10}>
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
