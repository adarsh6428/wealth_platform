import { Container, Divider, Stack, styled } from '@mui/material'
import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { InputWrapper, RadioButtons } from 'src/components'
import { useCountryContext } from 'src/providers'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy'
import { LabelWithValue } from 'src/utilities'
import { QuotationFooter } from '../components/QuotationFooter'
import { usePaymentPlanDetails } from './hooks/usePaymentPlanDetails'

const covidVaccineOptions: Array<LabelWithValue> = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' },
]
const dosesOptions: Array<LabelWithValue> = [
    { label: 'Single', value: 'single' },
    { label: 'Both', value: 'both' },
]

const maritalStatus: Array<LabelWithValue> = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' },
]

const isSpouseWoking: Array<LabelWithValue> = [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' },
]
export function PlanDetailsForm() {
    const {
        registerPlanDetail,
        handlePaymentPlanDetailsSubmit,
        onPlanDetailSubmit,
    } = usePaymentPlanDetails()
    const { lifeInsuranceOffers } = useLifePolicyContext()
    const { symbol } = useCountryContext()
    const { productId } = useParams()
    const selectedPolicy = useMemo(
        () =>
            lifeInsuranceOffers.find(
                (policy) => policy.productId.toString() === productId
            ),
        [lifeInsuranceOffers, productId]
    )
    return (
        <>
            <PaymentDetailStyled>
                <Container className="item-container">
                    <Stack className="input-details">
                        <InputWrapper label="COVID-19 Vaccination Completed?">
                            <RadioButtons
                                label=""
                                sx={{
                                    backgroundColor: 'transparent',
                                    '.radio-button': {
                                        borderRadius: '30px',
                                        padding: 0.5,
                                        backgroundColor: 'background.paper',
                                    },
                                }}
                                {...registerPlanDetail('covidVaccination')}
                                options={covidVaccineOptions}
                                row
                                variant="dark"
                            />
                        </InputWrapper>
                    </Stack>
                    <Stack className="input-details">
                        <InputWrapper label="Doses">
                            <RadioButtons
                                label=""
                                sx={{
                                    backgroundColor: 'transparent',
                                    '.radio-button': {
                                        borderRadius: '30px',
                                        padding: 0.5,
                                        backgroundColor: 'background.paper',
                                    },
                                }}
                                {...registerPlanDetail('doses')}
                                options={dosesOptions}
                                row
                            />
                        </InputWrapper>
                    </Stack>
                    <Divider />
                    <Stack className="input-details">
                        <InputWrapper label="Are you married?">
                            <RadioButtons
                                label=""
                                sx={{
                                    backgroundColor: 'transparent',
                                    '.radio-button': {
                                        borderRadius: '30px',
                                        padding: 0.5,
                                        backgroundColor: 'background.paper',
                                    },
                                }}
                                {...registerPlanDetail('maritalStatus')}
                                options={maritalStatus}
                                row
                            />
                        </InputWrapper>
                    </Stack>
                    <Stack className="input-details">
                        <InputWrapper label="Is your spouse working?">
                            <RadioButtons
                                label=""
                                sx={{
                                    backgroundColor: 'transparent',
                                    '.radio-button': {
                                        borderRadius: '30px',
                                        padding: 0.5,
                                        backgroundColor: 'background.paper',
                                    },
                                }}
                                {...registerPlanDetail('isSpouseWorking')}
                                options={isSpouseWoking}
                                row
                            />
                        </InputWrapper>
                    </Stack>
                </Container>
            </PaymentDetailStyled>
            <QuotationFooter
                amount={selectedPolicy?.modalPremWithTax}
                onClick={handlePaymentPlanDetailsSubmit(onPlanDetailSubmit)}
            />
        </>
    )
}

const PaymentDetailStyled = styled(Stack)(({ theme }) => ({
    '.item-container': {
        position: 'relative',
        display: 'grid',
        gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            width: '40%',
        },
    },

    '.button-container': {
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        padding: theme.spacing(2),
        alignItems: 'center',
        position: 'absolute',
        backgroundColor: theme.palette.common.black,
        bottom: 0,
        '>button': {
            flex: 0.3,
            height: 50,
        },
    },
}))
