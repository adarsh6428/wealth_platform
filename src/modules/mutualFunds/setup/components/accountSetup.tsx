import {
    Button,
    Card,
    CircularProgress,
    Container,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, RadioButtons } from 'src/components'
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

    const { minorDetails, jointAccountHolderDetails } = useMFSetupFormContext()
    const [isAddingForMinor, setIsAddingForMinor] = useState(false)
    const [searchParams, setSearchParams] = useSearchParams()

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
                        borderRadius: 4,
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
                            investingAccountForm?.setValue(
                                'investingFor',
                                e.target.value
                            )
                            const params = new URLSearchParams(searchParams)
                            params.set('investingFor', e.target.value)
                            setSearchParams(params)
                        }}
                    />
                </FormProvider>
                <AccountDetailsCard setIsAddingForMinor={setIsAddingForMinor} />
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
