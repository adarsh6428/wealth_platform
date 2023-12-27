import { InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Container,
    Stack,
    Typography,
} from '@mui/material'
import { differenceInYears, parseISO } from 'date-fns'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, RadioButtons } from 'src/components'
import {
    useAddClientContext,
    useCountryContext,
    useCustomerContext,
} from 'src/providers'
import { useMFSetupFormContext } from 'src/providers/mutualFunds'
import { countryMasters, stateMasters } from 'src/utilities/masters'
import { MinorAccountSetup } from '.'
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
    const { setIsAddClientOpen } = useAddClientContext()
    const { customerData } = useCustomerContext()
    const { dialCode } = useCountryContext()
    const {
        minorDetails,
        jointAccountHolderDetails,
        setJointAccountHolderDetails,
        setUserType,
    } = useMFSetupFormContext()
    const [isAddingForMinor, setIsAddingForMinor] = useState(false)

    return (
        <Container disableGutters sx={{ height: '100vh' }}>
            <MinorAccountSetup
                activeStep={activeStep}
                setActiveStep={setActiveStep}
                isAddingForMinor={isAddingForMinor}
                setIsAddingForMinor={setIsAddingForMinor}
            />

            <Stack p={2} height="100%" direction="column" gap={2}>
                <Card
                    sx={{
                        p: 2,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Typography variant="body2">Main Account Type</Typography>
                    <Typography variant="h6">Individual</Typography>
                </Card>
                <FormProvider {...investingAccountForm}>
                    <RadioButtons
                        label="Investing For?"
                        options={investingForOptions}
                        variant="light"
                        name="investingFor"
                        divider
                        sx={{
                            gap: 1,
                            padding: 2,
                        }}
                        onChange={(e) => {
                            setUserType(e.target.value)
                        }}
                    />
                </FormProvider>
                {investingAccountForm?.watch('investingFor') === 'minor' ? (
                    !minorDetails ? (
                        <Card sx={{ p: 2, gap: 2, display: 'grid' }}>
                            <Stack direction="row" gap={2}>
                                <InfoOutlined />
                                <Typography variant="h6">
                                    Minor’s details required
                                </Typography>
                            </Stack>
                            <Button
                                onClick={() => setIsAddingForMinor(true)}
                                fullWidth
                                variant="contained"
                            >
                                Add Details
                            </Button>
                        </Card>
                    ) : (
                        <Card sx={{ p: 2, display: 'grid', gap: 1 }}>
                            <Typography variant="h6">
                                {minorDetails.fullName}
                            </Typography>
                            <Typography variant="h6">
                                {minorDetails.parentRelationship?.toUpperCase()}
                            </Typography>
                            <Typography variant="body2">
                                {differenceInYears(
                                    new Date(),
                                    new Date(minorDetails?.dob)
                                )}
                                {minorDetails.gender?.toUpperCase()} |{' '}
                                {
                                    countryMasters?.find(
                                        (country) =>
                                            country?.value ===
                                            minorDetails?.countryOfResidence
                                    )?.label
                                }
                            </Typography>

                            {/* <Typography variant="body2">
                                    ID Document - {minorDetails?.}
                                </Typography> */}
                        </Card>
                    )
                ) : investingAccountForm?.watch('investingFor') === 'self' ? (
                    <Card sx={{ p: 2, display: 'grid', gap: 1 }}>
                        <Typography variant="h6">
                            {customerData?.fullName}
                        </Typography>
                        <Typography variant="body2">
                            {differenceInYears(
                                new Date(),
                                parseISO(customerData?.dob ?? '')
                            )}
                            {customerData?.gender?.toUpperCase()} |{' '}
                            {countryMasters?.find(
                                (country) =>
                                    country?.value ===
                                    customerData?.customerAddresses?.[0]
                                        ?.countryName
                            )?.label ?? 'India '}
                            ,
                            {
                                stateMasters.find(
                                    (state) =>
                                        state.value ===
                                        customerData?.customerAddresses?.[0]
                                            ?.stateName
                                )?.label
                            }
                        </Typography>
                        <Typography variant="body2">
                            {dialCode} {customerData?.mobileNo}
                        </Typography>
                        <Typography variant="body2">
                            {customerData?.emailId}
                        </Typography>
                    </Card>
                ) : investingAccountForm?.watch('investingFor') === 'joint' ? (
                    <Stack direction="column" gap={2}>
                        <Card sx={{ p: 2, gap: 2, display: 'grid' }}>
                            <Typography variant="h6">
                                {customerData?.fullName}
                            </Typography>
                            <Typography variant="body2">
                                First Holder
                            </Typography>
                        </Card>
                        {jointAccountHolderDetails?.map((item) => (
                            <Card
                                sx={{ p: 2, display: 'grid', gap: 1 }}
                                key={item?.customerId}
                            >
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Typography variant="h6">
                                        {item?.fullName}
                                    </Typography>
                                    <Box
                                        component="img"
                                        src="/assets/icons/deleteIcon.svg"
                                        onClick={() =>
                                            setJointAccountHolderDetails(
                                                (prev) =>
                                                    prev?.filter(
                                                        (p) =>
                                                            p?.customerId !==
                                                            item?.customerId
                                                    )
                                            )
                                        }
                                    />
                                </Stack>
                                <Typography variant="body2">
                                    {differenceInYears(
                                        new Date(),
                                        new Date(item?.dob ?? new Date())
                                    )}
                                    {item?.gender?.toUpperCase()} |{' '}
                                    {
                                        countryMasters?.find(
                                            (country) =>
                                                country?.value ===
                                                item?.customerAddresses?.[0]
                                                    ?.countryName
                                        )?.label
                                    }
                                    ,
                                    {
                                        stateMasters.find(
                                            (state) =>
                                                state.value ===
                                                item?.customerAddresses?.[0]
                                                    ?.stateName
                                        )?.label
                                    }
                                </Typography>
                                <Typography variant="body2">
                                    {dialCode} {item?.mobileNo}
                                </Typography>
                                <Typography variant="body2">
                                    {item?.emailId}
                                </Typography>
                            </Card>
                        ))}
                        <Stack direction="column" gap={2} alignItems="center">
                            <Button
                                fullWidth
                                onClick={() => setIsAddClientOpen(true)}
                                variant="text"
                                color="secondary"
                                sx={{
                                    border: '1px dashed',
                                    // backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='white' stroke-width='1' stroke-dasharray='30%2c 25' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
                                    borderRadius: 0,
                                    p: 1,
                                }}
                                disabled={
                                    (jointAccountHolderDetails?.length ?? 0) >=
                                    2
                                }
                            >
                                Add Joint Holder
                            </Button>
                            <Typography variant="body2">
                                Up to 2 joint holders can be added
                            </Typography>
                        </Stack>
                    </Stack>
                ) : null}
            </Stack>
            <ButtonContainer>
                <Button fullWidth variant="outlined">
                    Save and Exit
                </Button>
                <Button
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
                    {postInvestingAccountDetails.isLoading ? (
                        <CircularProgress color="secondary" size={20} />
                    ) : (
                        'Next Step'
                    )}
                </Button>
            </ButtonContainer>
        </Container>
    )
}
