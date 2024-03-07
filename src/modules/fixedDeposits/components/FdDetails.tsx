import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Container, Stack, Typography } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    ButtonContainer,
    CurrencyInput,
    Header,
    RadioButtons,
} from 'src/components'
import { useCustomerContext } from 'src/providers'
import { yup } from 'src/utilities'

export const FdDetails = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()

    const fdForm = useForm({
        defaultValues: {
            amount: '',
            date: '',
        },
        resolver: yupResolver(
            yup.object({
                amount: yup.string().required('Amount is mandatory'),
                date: yup.string().required('Date is mandatory'),
            })
        ),
    })

    const handleFdSubmit = fdForm.handleSubmit(() => {
        navigate(`/${customerData?.customerId}/fixed-deposits/offers`)
    })

    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Fixed Deposit Details',
                        subtitle: customerData?.fullName,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Container>
                <Typography variant="h4">About Investment</Typography>

                <FormProvider {...fdForm}>
                    <Stack direction="column" gap={2}>
                        <CurrencyInput
                            variant="light"
                            name="amount"
                            placeholder="Amount to be invested"
                            label="Amount to be invested"
                        />
                        <RadioButtons
                            name="date"
                            label="Date of Maturity"
                            divider
                            variant="light"
                            options={[
                                {
                                    label: '6 Months',
                                    value: '6m',
                                },
                                {
                                    label: '1 Year',
                                    value: '1y',
                                },
                                {
                                    label: '2 Years',
                                    value: '2y',
                                },
                                {
                                    label: '5 Year Lock-in (Tax Savings)',
                                    value: '5y',
                                },
                                {
                                    label: 'Enter Date',
                                    value: 'date',
                                },
                            ]}
                            sx={{
                                gap: 0.5,
                                p: 1,
                            }}
                        />
                    </Stack>
                    <ButtonContainer
                        sx={{
                            p: 2,
                            bottom: '0',
                            justifyContent: 'space-around',
                            position: 'fixed',
                        }}
                    >
                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            color="primary"
                            onClick={handleFdSubmit}
                        >
                            View Offers
                        </Button>
                    </ButtonContainer>
                </FormProvider>
            </Container>
        </>
    )
}
