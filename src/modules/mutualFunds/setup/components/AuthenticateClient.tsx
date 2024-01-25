import { LoadingButton } from '@mui/lab'
import { Box, Button, Card, Chip, Stack, Typography } from '@mui/material'
import { ButtonContainer, Header } from 'src/components'
import {
    EFundSetupSteps,
    useCustomerContext,
    useMFSetupFormContext,
} from 'src/providers'
import { AccountDetailsCard } from '.'
import { useAuthClient } from '..'

export const AuthenticateClient = () => {
    const { customerData, userAge, permanentAddress } = useCustomerContext()
    const {
        setIsFundSetupStatusOpen,
        bseClientDetails,
        setActiveFundSetupStep,
        toggleEditInvestingAccount,
    } = useMFSetupFormContext()

    const { clientAuthMutation } = useAuthClient()

    return (
        <Stack sx={{ height: '100dvh' }}>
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
                            setIsFundSetupStatusOpen(true)
                        },
                    },
                    text: {
                        title: 'Investing Account Details',
                        subtitle: customerData?.fullName,
                    },
                }}
            />
            <Stack p={2} gap={2}>
                <Typography variant="h5" fontWeight={800}>
                    Primary Client Authentication
                </Typography>
                <Card sx={{ borderRadius: 5 }}>
                    <Stack p={2} direction="column" gap={2.5}>
                        <Stack gap={1}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography variant="body2">
                                    Primary Applicant
                                </Typography>
                                <Chip
                                    size="small"
                                    sx={{
                                        bgcolor:
                                            bseClientDetails?.isCustomerAuthenticated
                                                ? 'success.main'
                                                : 'warning.light',
                                    }}
                                    label={
                                        <Typography
                                            variant="caption"
                                            fontWeight={700}
                                            textTransform="uppercase"
                                        >
                                            {bseClientDetails?.isCustomerAuthenticated
                                                ? 'Verified'
                                                : 'Pending'}
                                        </Typography>
                                    }
                                />
                            </Stack>
                            <Typography variant="h6">
                                {customerData?.fullName}
                            </Typography>
                            <Typography variant="body2">
                                {userAge} | {permanentAddress?.cityName},{' '}
                                {permanentAddress?.countryName}
                            </Typography>
                        </Stack>
                        {!bseClientDetails?.isCustomerAuthenticated && (
                            <Stack gap={1}>
                                <LoadingButton
                                    loading={clientAuthMutation.isLoading}
                                    onClick={() => clientAuthMutation.mutate()}
                                    variant="contained"
                                    disabled={
                                        bseClientDetails?.investingFor.toLowerCase() !==
                                            'minor' &&
                                        !bseClientDetails?.nominees.length
                                    }
                                >
                                    Authenticate Primary Client
                                </LoadingButton>
                                {!bseClientDetails?.nominees.length && (
                                    <Typography variant="body1">
                                        *Available after nominee setup
                                    </Typography>
                                )}
                            </Stack>
                        )}
                    </Stack>
                </Card>
                {bseClientDetails?.investingFor.toLowerCase() !== 'self' && (
                    <Stack gap={1}>
                        <Typography variant="h6" fontSize={18}>
                            Other Holders
                        </Typography>
                        <AccountDetailsCard isEdit={false} />
                    </Stack>
                )}
            </Stack>
            <ButtonContainer>
                <Button
                    fullWidth
                    variant="text"
                    onClick={() => {
                        setActiveFundSetupStep(EFundSetupSteps.accountSetup)
                        toggleEditInvestingAccount(true)
                    }}
                >
                    Edit investing account details
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
