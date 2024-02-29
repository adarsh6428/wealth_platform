import { BorderColor } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    CircularProgress,
    Container,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useMultipleQuotes } from 'src/modules/lifeInsurance/hooks'
import { PlanTypesDialog } from './PlanTypesDialog'

export const CheckPlanOptions = () => {
    const {
        postGenerateMultipleQuote,
        setShowPlanTypes,
        showPlanTypes,
        planTypeDetails,
        handleGetPlanTypeDetails,
        handleOnPlanTypeChange,
        selectedPolicyType,
        setSelectedPolicyType,
    } = useMultipleQuotes()
    const selectedPolicy = planTypeDetails?.find(
        (plan) => plan.id === selectedPolicyType
    )

    if (postGenerateMultipleQuote.isLoading) {
        return (
            <CircularProgress
                sx={{ alignSelf: 'center', mt: 3, mb: 2 }}
                color="secondary"
                size={28}
            />
        )
    }

    if (!planTypeDetails?.length) return null

    return (
        <Container sx={{ mt: 2 }}>
            <PlanTypesDialog
                setShowPlanTypes={setShowPlanTypes}
                showPlanTypes={showPlanTypes}
                planTypeOptions={planTypeDetails}
                handleOnPlanTypeChange={handleOnPlanTypeChange}
                selectedPolicyType={selectedPolicyType}
                setSelectedPolicyType={setSelectedPolicyType}
            />
            <Stack
                bgcolor="background.paper"
                direction="row"
                p={2}
                borderRadius={4}
                alignItems="center"
            >
                <Typography flex={1} variant="h6">
                    {selectedPolicyType
                        ? selectedPolicy?.sachetName
                        : 'Few plan options available.'}
                </Typography>
                {selectedPolicyType ? (
                    <IconButton
                        onClick={handleGetPlanTypeDetails}
                        sx={{
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <BorderColor />
                    </IconButton>
                ) : (
                    <LoadingButton
                        loading={postGenerateMultipleQuote.isLoading}
                        onClick={handleGetPlanTypeDetails}
                        variant="contained"
                        sx={{ width: '50%' }}
                    >
                        Check Plans
                    </LoadingButton>
                )}
            </Stack>
        </Container>
    )
}
