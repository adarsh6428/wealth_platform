import { Close } from '@mui/icons-material'
import {
    Button,
    Card,
    CardActionArea,
    Dialog,
    FormControlLabel,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { ButtonContainer, DarkPaper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { IPlanTypeDetails } from 'src/modules/lifeInsurance/hooks'
import {
    useCountryContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'

export const PlanTypesDialog = ({
    showPlanTypes,
    setShowPlanTypes,
    planTypeOptions,
    handleOnPlanTypeChange,
    setSelectedPolicyType,
    selectedPolicyType,
}: {
    showPlanTypes: boolean
    setShowPlanTypes: React.Dispatch<React.SetStateAction<boolean>>
    planTypeOptions?: IPlanTypeDetails[]
    handleOnPlanTypeChange: () => void
    setSelectedPolicyType: React.Dispatch<React.SetStateAction<string>>
    selectedPolicyType: string
}) => {
    const { isMobile } = useViewPort()
    const { productMaster } = useLifeInsuranceQuotationContext()
    const { symbol } = useCountryContext()
    const { reset } = useFormContext()

    return (
        <Dialog
            key="planTypesDialog"
            PaperComponent={DarkPaper}
            open={showPlanTypes}
            fullScreen={isMobile}
        >
            <Header
                disableBack
                options={{
                    text: {
                        title: 'Plan Options',
                        subtitle:
                            productMaster?.ProductName ?? 'Life insurance Plan',
                    },
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => {
                            setShowPlanTypes(false)
                            setSelectedPolicyType('')
                        },
                    },
                }}
            />
            <Stack p={2}>
                <Typography fontSize={20} fontWeight={800}>
                    Select Plan Type
                </Typography>
                <RadioGroup
                    sx={{ display: 'grid', gap: 2, mt: 2 }}
                    value={selectedPolicyType}
                    onChange={(e) => setSelectedPolicyType(e.target.value)}
                >
                    {planTypeOptions?.map((plan) => (
                        <Card key={plan.id} sx={{ borderRadius: 4 }}>
                            <CardActionArea
                                component="label"
                                sx={{
                                    p: 2,
                                    display: 'grid',
                                    justifyContent: 'unset',
                                    gap: 2,
                                }}
                            >
                                <FormControlLabel
                                    label={
                                        <Typography variant="h6">
                                            {plan.sachetName}
                                        </Typography>
                                    }
                                    value={plan.id}
                                    control={<Radio />}
                                />

                                <Typography variant="body2">
                                    {plan.sachetDescription}
                                </Typography>
                                <Stack direction="row" gap={2}>
                                    <Stack
                                        flex={1}
                                        direction="column"
                                        gap={0.5}
                                    >
                                        <Typography
                                            color="common.lightgrey"
                                            variant="body1"
                                        >
                                            Benefits
                                        </Typography>
                                        <Typography variant="h6">
                                            {symbol}
                                            {plan.SumAssured}
                                        </Typography>
                                    </Stack>
                                    <Stack
                                        flex={1}
                                        direction="column"
                                        gap={0.5}
                                    >
                                        <Typography
                                            color="common.lightgrey"
                                            variant="body1"
                                        >
                                            Premium
                                        </Typography>
                                        <Typography variant="h6">
                                            {symbol}
                                            {plan.ModalPremium}
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </CardActionArea>
                        </Card>
                    ))}
                </RadioGroup>
            </Stack>
            <ButtonContainer sx={{ alignItems: 'center' }}>
                <Button
                    sx={{
                        display: selectedPolicyType ? 'block' : 'none',
                        fontSize: 14,
                    }}
                    variant="text"
                    fullWidth
                    onClick={() => {
                        setSelectedPolicyType('')
                        setShowPlanTypes(false)
                        reset({
                            '': '',
                        })
                    }}
                >
                    Clear Selection
                </Button>
                <Button
                    sx={{ fontSize: 14 }}
                    variant="contained"
                    fullWidth
                    onClick={handleOnPlanTypeChange}
                >
                    Confirm
                </Button>
            </ButtonContainer>
        </Dialog>
    )
}
