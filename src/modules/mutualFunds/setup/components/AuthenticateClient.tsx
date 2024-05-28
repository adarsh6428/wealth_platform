import { LoadingButton } from '@mui/lab'
import { Box, Button, Card, Chip, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { ButtonContainer, Header } from 'src/components'
import { useCustomerContext, useMFSetupFormContext } from 'src/providers'
import { isWebUrl } from 'src/utilities'
import { AccountDetailsCard } from '.'
import { useAuthClient } from '..'
import { UploadChequeDialog } from './UploadChequeDialog'

export const AuthenticateClient = () => {
    const [openChequeDialog, setOpenChequeDialog] = useState(false)
    const { customerData, userAge, permanentAddress } = useCustomerContext()
    const {
        toggleIsSetupStatusOpen,
        bseClientDetails,
        setActiveFundSetupStep,
        toggleEditInvestingAccount,
    } = useMFSetupFormContext()

    const {
        clientAuthMutation,
        getBseClientDetails,
        handleExternalSiteRedirect,
    } = useAuthClient()

    const onAuthenticateClick = () => {
        clientAuthMutation.mutate(undefined, {
            onSuccess: (res) => {
                if (isWebUrl(res.data.response)) {
                    if (window.flutter_inappwebview) {
                        handleExternalSiteRedirect(res.data.response)
                        return
                    }
                    window.open(res.data.response, '_blank')
                    return
                }
                // if (res.data.response === 'Authenticated !') {
                getBseClientDetails?.refetch()
                toggleIsSetupStatusOpen(true, undefined, {
                    replace: true,
                })
                //     return
                // }

                // TODO: this is for testing purpose only in web
                // postClientAuth.mutate({ status: 'Y' })
            },
        })
    }
    console.log(bseClientDetails, 'here getBseClientDetails')
    return (
        <Stack sx={{ height: '100dvh' }}>
            <UploadChequeDialog
                open={openChequeDialog}
                onClose={() => setOpenChequeDialog(false)}
            />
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
                            toggleIsSetupStatusOpen(true, undefined, {
                                replace: true,
                            })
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
                                    onClick={() => setOpenChequeDialog(true)}
                                    variant="contained"
                                    disabled={
                                        bseClientDetails?.investingFor.toLowerCase() !==
                                            'minor' &&
                                        !bseClientDetails?.nominees.length
                                    }
                                >
                                    Upload Cheque
                                </LoadingButton>
                                {bseClientDetails?.investingFor?.toLowerCase() !==
                                    'minor' &&
                                    !bseClientDetails?.nominees.length && (
                                        <Typography variant="body1">
                                            *Available after nominee setup
                                        </Typography>
                                    )}
                            </Stack>
                        )}
                        {/* NOTE: uncomment this section when BSE auth starts working */}
                        {/* {!bseClientDetails?.isCustomerAuthenticated && (
                            <Stack gap={1}>
                                <LoadingButton
                                    loading={clientAuthMutation.isLoading}
                                    onClick={onAuthenticateClick}
                                    variant="contained"
                                    disabled={
                                        bseClientDetails?.investingFor.toLowerCase() !==
                                            'minor' &&
                                        !bseClientDetails?.nominees.length
                                    }
                                >
                                    Authenticate Primary Client
                                </LoadingButton>
                                {bseClientDetails?.investingFor?.toLowerCase() !==
                                    'minor' &&
                                    !bseClientDetails?.nominees.length && (
                                        <Typography variant="body1">
                                            *Available after nominee setup
                                        </Typography>
                                    )}
                            </Stack>
                        )} */}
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
                        toggleEditInvestingAccount(true, {
                            replace: true,
                        })
                    }}
                >
                    {/* Edit investing account details */}
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
