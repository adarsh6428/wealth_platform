import { LoadingButton } from '@mui/lab'
import { Box, Card, Container, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header, RadioButtons } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { useMFSetupFormContext } from 'src/providers/mutualFunds'
import { AccountDetailsCard, MinorAccountSetup } from '.'
import { useMFAccountSetup } from '../hooks/MFAccountSetup/useMFAccountSetup'

const investingForOptions = [
    {
        label: 'Self',
        value: 'self',
    },
    {
        label: 'Minor',
        value: 'minor',
    },
    {
        label: 'Jointly',
        value: 'joint',
    },
]

export const MutualFundsAccountSetup = () => {
    const {
        investingAccountForm,
        activeStep,
        setActiveStep,
        handleAccountSetupSubmit,
        postInvestingAccountDetails,
    } = useMFAccountSetup()
    const { isDesktop } = useViewPort()

    const { customerData } = useCustomerContext()
    const { minorDetails, jointAccountHolderDetails, toggleIsSetupStatusOpen } =
        useMFSetupFormContext()
    const [isAddingForMinor, setIsAddingForMinor] = useState(false)
    const [searchParams, setSearchParams] = useSearchParams()

    return (
        <Container disableGutters sx={{ height: '100dvh' }}>
            <Header
                options={{
                    icon: {
                        secondary: (
                            <Box
                                component="img"
                                src="/assets/icons/encrypted_icon.svg"
                            />
                        ),
                    },
                    iconAction: {
                        primary: () => {
                            toggleIsSetupStatusOpen(true)
                        },
                    },
                    text: {
                        title: 'Investing Account Details',
                        subtitle: customerData?.fullName,
                    },
                }}
            />
            <MinorAccountSetup
                activeStep={activeStep}
                setActiveStep={setActiveStep}
                isAddingForMinor={isAddingForMinor}
                setIsAddingForMinor={setIsAddingForMinor}
            />
            <FormProvider {...investingAccountForm}>
                <Stack p={2} height="100%" direction="column" gap={2}>
                    <Card
                        sx={{
                            p: 2,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            borderRadius: 4,
                        }}
                    >
                        <Typography variant="body2">
                            Main Account Type
                        </Typography>
                        <Typography variant="h6">Individual</Typography>
                    </Card>

                    <Stack direction={isDesktop ? 'row' : 'column'} gap={2}>
                        <Box
                            flex={1}
                            sx={{
                                '.MuiFormControl-root': {
                                    width: '100%',
                                },
                            }}
                        >
                            <RadioButtons
                                label="Investing For?"
                                options={investingForOptions}
                                variant="light"
                                name="investingFor"
                                divider
                                sx={{
                                    gap: 1,
                                    padding: 2,
                                    width: '100%',
                                }}
                                onChange={(e) => {
                                    investingAccountForm?.setValue(
                                        'investingFor',
                                        e.target.value
                                    )
                                    const params = new URLSearchParams(
                                        searchParams
                                    )
                                    params.set('investingFor', e.target.value)
                                    setSearchParams(params)
                                }}
                            />
                        </Box>
                        <Box flex={1}>
                            <AccountDetailsCard
                                setIsAddingForMinor={setIsAddingForMinor}
                            />
                        </Box>
                    </Stack>
                </Stack>
            </FormProvider>
            <ButtonContainer noBackground={isDesktop}>
                <LoadingButton
                    loading={postInvestingAccountDetails.isLoading}
                    disabled={
                        (investingAccountForm?.watch('investingFor') ===
                            'minor' &&
                            !minorDetails) ||
                        (investingAccountForm?.watch('investingFor') ===
                            'joint' &&
                            !jointAccountHolderDetails?.length)
                    }
                    fullWidth
                    variant="contained"
                    onClick={handleAccountSetupSubmit}
                >
                    Save Progress
                </LoadingButton>
            </ButtonContainer>
        </Container>
    )
}
