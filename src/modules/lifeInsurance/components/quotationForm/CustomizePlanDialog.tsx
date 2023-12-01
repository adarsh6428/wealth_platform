import { ArrowBack, InfoOutlined } from '@mui/icons-material'
import { Dialog } from '@mui/material'
import { FC, PropsWithChildren } from 'react'
import { useNavigate } from 'react-router-dom'
import { DarkPaper, FormStepper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    EInsuranceSteps,
    useLifeInsuranceQuotationContext,
} from 'src/providers/lifeInsuranceQuotation'
import { PremiumBreakUpDialog } from './components/PremiumBreakUpDialog'
import { ProductInformation } from './components/ProductInformation'
import { PlanDetailsForm } from './planDetails'

interface Props {}

const insuranceSteps = [
    'Plan Details',
    'Additional Details',
] as EInsuranceSteps[]

export const CustomizePlanDialog: FC<PropsWithChildren<Props>> = () => {
    const { activeStep, setActiveStep } = useLifeInsuranceQuotationContext()
    const { isMobile } = useViewPort()

    return (
        <Dialog PaperComponent={DarkPaper} open fullScreen={isMobile}>
            <PlanFormHeader />
            <PremiumBreakUpDialog />
            <FormStepper
                // disableNext
                showControls
                variant="secondary"
                onChange={(step) => setActiveStep(step)}
                steps={insuranceSteps.map((step) => ({
                    label: step,
                    value: step,
                }))}
                activeStep={activeStep}
            />
            {activeStep === EInsuranceSteps.planDetails && <PlanDetailsForm />}
            {/* {activeStep === EInsuranceSteps.personalDetails && (
                <PersonalDetails />
            )} */}
            {activeStep === EInsuranceSteps.additionalDetails && (
                <ProductInformation />
            )}
        </Dialog>
    )
}

export const PlanFormHeader = () => {
    const navigate = useNavigate()

    return (
        <Header
            options={{
                text: {
                    title: 'Protect Super Life',
                    subtitle: 'Rohan Sharma - 22F - Non Smoking - 20L',
                },
                icon: {
                    primary: <ArrowBack />,
                    secondary: <InfoOutlined />,
                },
                iconAction: {
                    primary: () => navigate(-1),
                },
            }}
        />
    )
}
