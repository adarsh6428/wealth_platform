import { ArrowForwardIos } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Box, Button, Card, Divider, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext, useMFSetupFormContext } from 'src/providers'
import { AddFatcaFormDialog, useFatcaRegistration } from '..'

export const countryOptions = [
    { label: 'India', value: 'india' },
    { label: 'USA', value: 'usa' },
]

export const FatcaRegistration = () => {
    const { isDesktop } = useViewPort()
    const [isEditingFatca, setIsEditingFatca] = useState(false)
    const { customerData } = useCustomerContext()
    const { toggleIsSetupStatusOpen } = useMFSetupFormContext()
    const {
        fatcaRegistrationForm,
        handlePostFatca,
        addFatca,
        fatcaDetails,
        fatcaEligibleUsers,
        usersDefaultIncomeSlab,
    } = useFatcaRegistration({
        setIsEditingFatca,
        isEditingFatca,
    })

    const { reset } = fatcaRegistrationForm

    const handleOnAddFatca = (id: string) => {
        const userData = fatcaDetails?.find((item) => item.customerId === id)

        setIsEditingFatca(true)
        reset({
            customerId: id,
            addressType: userData?.addressType ?? '',
            birthCountry: userData?.birthCountry ?? '',
            birthPlace: userData?.birthPlace ?? '',
            incomeSlab:
                userData?.incomeSlab ?? usersDefaultIncomeSlab[id] ?? '',
            incomeSource: userData?.sourceOfWealth ?? '',
            politicalExposure: userData?.politicalExposure ?? '',
            dividendPayout: userData?.dividendPayPreference ?? '',
            preferredCommunicationMode: userData?.preferredCommunication ?? '',
            taxResidenceCountry:
                userData?.taxResidencies?.map((item) => ({
                    country: item.countryCode,
                    identificationDocument:
                        item.identificationDocumentType ?? '',
                    identificationNumber: item.identificationNumber ?? '',
                })) ?? [],
        })
    }

    return (
        <Stack height="100dvh">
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
                        title: 'FATCA Declaration',
                        subtitle: customerData?.fullName,
                    },
                }}
            />

            <FormProvider {...fatcaRegistrationForm}>
                <AddFatcaFormDialog
                    customerName={
                        fatcaEligibleUsers.find(
                            (user) =>
                                user?.customerId ===
                                fatcaRegistrationForm.watch('customerId')
                        )?.firstName ?? ''
                    }
                    isLoading={addFatca.isLoading}
                    handlePostFatca={handlePostFatca}
                    onClose={() => setIsEditingFatca(false)}
                    open={isEditingFatca}
                />
            </FormProvider>

            <Stack p={2}>
                <Stack direction="column" gap={2}>
                    <Typography variant="h5" fontWeight={800}>
                        FATCA Declaration
                    </Typography>
                    {fatcaEligibleUsers.map((user) => (
                        <FatcaCard
                            isCompleted={
                                !!fatcaDetails?.find(
                                    ({ customerId }) =>
                                        customerId === user?.customerId
                                )?.isFatcaSuccess
                            }
                            key={user?.customerId}
                            fullName={user?.fullName ?? ''}
                            customerId={user?.customerId ?? ''}
                            onClick={() =>
                                user?.customerId &&
                                handleOnAddFatca(user.customerId)
                            }
                        />
                    ))}
                </Stack>
            </Stack>
            <ButtonContainer noBackground={isDesktop}>
                <LoadingButton
                    fullWidth
                    variant="contained"
                    onClick={() => {
                        toggleIsSetupStatusOpen(true)
                    }}
                    loading={addFatca.isLoading}
                >
                    Save Progress
                </LoadingButton>
            </ButtonContainer>
        </Stack>
    )
}

interface FatcaCardProps {
    isCompleted: boolean
    fullName: string
    customerId: string
    onClick?: () => void
}
const FatcaCard = ({
    fullName,
    customerId,
    onClick,
    isCompleted,
}: FatcaCardProps) => {
    const { customerData } = useCustomerContext()
    return (
        <Card
            sx={{
                p: 2,
                display: 'grid',
                gap: 1.5,
                borderRadius: 6,
            }}
        >
            <Typography variant="h6">{fullName}</Typography>
            {customerData?.customerId === customerId && (
                <Typography variant="body2">First Holder</Typography>
            )}
            <Divider />
            <Stack direction="row" gap={2} alignItems="center">
                <Button
                    onClick={onClick}
                    sx={{ p: 0, color: isCompleted ? 'common.lightGreen' : '' }}
                    variant="text"
                    endIcon={
                        <ArrowForwardIos
                            sx={{
                                color: isCompleted
                                    ? 'common.lightGreen'
                                    : 'info.light',
                            }}
                            fontSize="small"
                        />
                    }
                >
                    {isCompleted ? 'View / Edit Fatca' : 'Complete Fatca'}
                </Button>
            </Stack>
        </Card>
    )
}
