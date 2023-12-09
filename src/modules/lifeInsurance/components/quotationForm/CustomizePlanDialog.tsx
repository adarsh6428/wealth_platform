import { ArrowBack, InfoOutlined } from '@mui/icons-material'
import { Dialog } from '@mui/material'
import { FC, PropsWithChildren } from 'react'
import { useNavigate } from 'react-router-dom'
import { DarkPaper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    EInsuranceSteps,
    useLifeInsuranceQuotationContext,
} from 'src/providers/lifeInsuranceQuotation'
import { PremiumBreakUpDialog } from './components/PremiumBreakUpDialog'
import { ProductInformation } from './components/ProductInformation'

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
            {/* <FormStepper
                // disableNext
                showControls
                variant="secondary"
                onChange={(step) => setActiveStep(step)}
                steps={insuranceSteps.map((step) => ({
                    label: step,
                    value: step,
                }))}
                activeStep={activeStep}
            /> */}
            {/* {activeStep === EInsuranceSteps.planDetails && <PlanDetailsForm />} */}
            {/* {activeStep === EInsuranceSteps.personalDetails && (
                <PersonalDetails />
            )} */}
            {/* {activeStep === EInsuranceSteps.additionalDetails && ( */}
            <ProductInformation />
            {/* )} */}
        </Dialog>
    )
}

export const PlanFormHeader = () => {
    const navigate = useNavigate()
    const { productMaster } = useLifeInsuranceQuotationContext()

    return (
        <Header
            options={{
                text: {
                    title: productMaster?.ProductName ?? 'Life insurance Plan',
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
