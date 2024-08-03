import { ArrowBack, InfoOutlined } from '@mui/icons-material'
import { Dialog } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { DarkPaper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { useLifeInsuranceQuotationContext } from 'src/providers/lifeInsuranceQuotation'
import { QuotationSummary } from '..'
import {
    CheckPlanOptions,
    PremiumBreakUpDialog,
    ProductInformation,
} from './components'

export const CustomizePlanDialog = () => {
    const { isMobile } = useViewPort()
    const { showSummary } = useLifeInsuranceQuotationContext()

    return (
        <Dialog
            PaperComponent={DarkPaper}
            open
            fullScreen={isMobile}
            PaperProps={{
                'aria-label': 'Customise Plan Dialog',
            }}
        >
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
            {showSummary ? (
                <QuotationSummary />
            ) : (
                <>
                    <PlanFormHeader />
                    <CheckPlanOptions />
                    <ProductInformation />
                </>
            )}
        </Dialog>
    )
}

export const PlanFormHeader = () => {
    const navigate = useNavigate()
    const { customerData, userAge } = useCustomerContext()
    const { productMaster } = useLifeInsuranceQuotationContext()
    const smokingStatus = customerData?.smokingStatus
        ? 'Smoking'
        : 'Non Smoking'
    return (
        <Header
            options={{
                text: {
                    title: productMaster?.ProductName ?? 'Life insurance Plan',
                    subtitle: `${customerData?.firstName} ${customerData?.lastName ?? ''} - ${userAge}${customerData?.gender?.toUpperCase()} - ${smokingStatus}`,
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
