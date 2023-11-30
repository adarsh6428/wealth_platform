import { InfoOutlined } from '@mui/icons-material'
import {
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
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, RadioButtons } from 'src/components'
import {
    IClientInfo,
    useAddClientContext,
    useCountryContext,
    useCustomerContext,
} from 'src/providers'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { IMinorClientDetails, Nullable } from 'src/utilities'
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
    const { setIsAddClientOpen, clientData } = useAddClientContext()
    const { customerData } = useCustomerContext()
    const { dialCode } = useCountryContext()
    const { setActiveFundSetupStep } = useMutualFundsContext()
    const [searchParam] = useSearchParams()
    // const handleNextStep = () => {
    //     if (investingAccountForm?.watch('investingFor') === 'self') {
    //         setActiveFundSetupStep(EFundSetupSteps?.nomineeDetails)
    //     }
    // }
    const [isAddingForMinor, setIsAddingForMinor] = useState(false)
    const [minorDetails, setMinorDetails] =
        useState<Nullable<IMinorClientDetails>>(null)
    const [jointAccountHolder, setJointAccountHolder] =
        useState<Nullable<IClientInfo>>()
    if (searchParam.get('addClientStep') === 'userCreated') {
        setJointAccountHolder(clientData)
    }

    return (
        <Container disableGutters sx={{ height: '100vh' }}>
            <MinorAccountSetup
                activeStep={activeStep}
                setActiveStep={setActiveStep}
                isAddingForMinor={isAddingForMinor}
                setIsAddingForMinor={setIsAddingForMinor}
                setMinorDetails={setMinorDetails}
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
                    />
                </FormProvider>
                {investingAccountForm?.watch('investingFor') === 'minor' ? (
                    !minorDetails?.isMinorSetupComplete ? (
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
                                {minorDetails.name}
                            </Typography>
                            <Typography variant="h6">
                                {minorDetails.relationship.toUpperCase()}
                            </Typography>
                            <Typography variant="body2">
                                {minorDetails.age}
                                {minorDetails.gender?.toUpperCase()} |{' '}
                                {minorDetails.country}
                            </Typography>

                            <Typography variant="body2">
                                ID Document - {minorDetails?.idProof}
                            </Typography>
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
                                parseISO(customerData?.dob)
                            )}
                            {customerData?.gender?.toUpperCase()} |{' '}
                            {customerData?.customerAddresses?.[0]?.stateName}
                        </Typography>
                        <Typography variant="body2">
                            {dialCode} {customerData?.mobileNo}
                        </Typography>
                        <Typography variant="body2">
                            {customerData?.emailId}
                        </Typography>
                    </Card>
                ) : investingAccountForm?.watch('investingFor') === 'joint' ? (
                    <Stack direction="column" gap={2} alignItems="center">
                        <Button
                            fullWidth
                            onClick={() => setIsAddClientOpen(true)}
                            color="secondary"
                            sx={{
                                border: '1px dashed',
                                // backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='white' stroke-width='1' stroke-dasharray='30%2c 25' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
                                borderRadius: 0,
                                p: 1,
                            }}
                        >
                            Add Joint Holder
                        </Button>
                        <Typography variant="body2">
                            Up to 2 joint holders can be added
                        </Typography>
                    </Stack>
                ) : null}
            </Stack>
            <ButtonContainer>
                <Button fullWidth variant="outlined">
                    Save and Exit
                </Button>
                <Button
                    disabled={
                        investingAccountForm?.watch('investingFor') ===
                            'minor' && !minorDetails?.isMinorSetupComplete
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
