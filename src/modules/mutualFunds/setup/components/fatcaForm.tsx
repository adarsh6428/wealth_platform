import { ArrowForwardIos } from '@mui/icons-material'
import {
    Button,
    Card,
    CircularProgress,
    Divider,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { ButtonContainer } from 'src/components'
import { useCustomerContext, useMFSetupFormContext } from 'src/providers'
import { IGetFatcaDetails } from 'src/utilities'
import { AddFatcaForm } from '.'
import { useFatcaRegistration } from '..'

export const countryOptions = [
    { label: 'India', value: 'india' },
    { label: 'USA', value: 'usa' },
]

export const FatcaRegistration = () => {
    const [isEditingFatca, setIsEditingFatca] = useState(false)
    const { customerData } = useCustomerContext()
    const {
        fatcaRegistrationForm,
        handleNext,
        addFatca,
        fatcaDetails,
        jointUserInfo,
    } = useFatcaRegistration({
        setIsEditingFatca,
        isEditingFatca,
    })

    const { reset } = fatcaRegistrationForm
    const { minorDetails, bseClientDetails } = useMFSetupFormContext()
    const handleOnAddFatca = (id: string) => {
        const resData: IGetFatcaDetails[] | undefined = fatcaDetails
        const userData = resData?.find((item) => item.customerId === id)
        setIsEditingFatca(true)
        reset({
            addressType: userData?.addressType ?? '',
            birthCountry: userData?.birthCountry ?? '',
            birthPlace: userData?.birthPlace ?? '',
            incomeSlab: userData?.incomeSlab ?? '',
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
        <Stack height="100vh">
            <Stack p={2}>
                {!isEditingFatca ? (
                    <Stack direction="column" gap={2}>
                        <Typography variant="h5" fontWeight={800}>
                            FATCA Declaration
                        </Typography>
                        <Card
                            sx={{
                                p: 2,
                                display: 'grid',
                                gap: 2,
                                borderRadius: 6,
                            }}
                        >
                            <Typography variant="h6">
                                {customerData?.fullName}
                            </Typography>
                            <Typography variant="body2">
                                First Holder
                            </Typography>
                            <Divider />
                            <Stack direction="row" gap={2} alignItems="center">
                                <Button
                                    onClick={() =>
                                        customerData?.customerId &&
                                        handleOnAddFatca(
                                            customerData.customerId
                                        )
                                    }
                                    sx={{ p: 0 }}
                                    variant="text"
                                >
                                    Add Fatca
                                </Button>
                                <ArrowForwardIos fontSize="small" />
                            </Stack>
                        </Card>
                        {bseClientDetails?.minorCustomerId ? (
                            <Card
                                sx={{
                                    p: 2,
                                    display: 'grid',
                                    gap: 2,
                                    borderRadius: 6,
                                }}
                            >
                                <Typography variant="h6">
                                    {minorDetails?.fullName}
                                </Typography>

                                <Divider />
                                <Stack
                                    direction="row"
                                    gap={2}
                                    alignItems="center"
                                >
                                    <Button
                                        onClick={() =>
                                            handleOnAddFatca(
                                                minorDetails?.customerId ?? ''
                                            )
                                        }
                                        sx={{ p: 0 }}
                                        variant="text"
                                    >
                                        Add Fatca
                                    </Button>
                                    <ArrowForwardIos fontSize="small" />
                                </Stack>
                            </Card>
                        ) : jointUserInfo?.length ? (
                            jointUserInfo.map((item) => (
                                <Card
                                    key={item.customerId}
                                    sx={{
                                        p: 2,
                                        display: 'grid',
                                        gap: 2,
                                        borderRadius: 6,
                                    }}
                                >
                                    <Typography variant="h6">
                                        {item?.fullName}
                                    </Typography>

                                    <Divider />
                                    <Stack
                                        direction="row"
                                        gap={2}
                                        alignItems="center"
                                    >
                                        <Button
                                            onClick={() =>
                                                handleOnAddFatca(
                                                    item?.customerId ?? ''
                                                )
                                            }
                                            sx={{ p: 0 }}
                                            variant="text"
                                        >
                                            Add Fatca
                                        </Button>
                                        <ArrowForwardIos fontSize="small" />
                                    </Stack>
                                </Card>
                            ))
                        ) : null}
                    </Stack>
                ) : (
                    <AddFatcaForm
                        fatcaRegistrationForm={fatcaRegistrationForm}
                    />
                )}
            </Stack>
            <ButtonContainer>
                <Button
                    fullWidth
                    variant="outlined"
                    color="secondary"
                    onClick={() => setIsEditingFatca(false)}
                >
                    Save and Exit
                </Button>
                <Button fullWidth variant="contained" onClick={handleNext}>
                    {addFatca.isLoading ? (
                        <CircularProgress color="secondary" size={20} />
                    ) : (
                        'Next Step'
                    )}
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
