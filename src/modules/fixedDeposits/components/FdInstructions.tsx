import { yupResolver } from '@hookform/resolvers/yup'
import {
    Button,
    Card,
    Chip,
    Container,
    FormControlLabel,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { RadioButtons } from 'src/components'
import { useClientFamily } from 'src/modules/clientProfile'
import {
    EFixedDepositSteps,
    useCustomerContext,
    useFixedDepositContext,
} from 'src/providers'
import { yup } from 'src/utilities'

export const FdInstructions = () => {
    const { familyDetails } = useClientFamily()
    const { setActiveStep } = useFixedDepositContext()

    return (
        <Container sx={{ mt: 3 }}>
            <Stack
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                gap={1.5}
            >
                <Typography variant="h4">
                    Nominee for this investment?
                </Typography>
                <Chip label="OPTIONAL" color="info" />
            </Stack>

            <RadioGroup defaultValue="" name="nomineeDetails" sx={{ mt: 3 }}>
                {familyDetails.map((memberType) =>
                    memberType.value.map((memberInfo) => (
                        <Card
                            key={memberInfo.customerId}
                            sx={{ flex: 1, mb: 3, borderRadius: 4 }}
                        >
                            <FormControlLabel
                                value={memberInfo.bseregistrationid}
                                control={<Radio />}
                                sx={{ width: '100%', p: 3 }}
                                label={
                                    <Typography variant="h6">
                                        {memberInfo.name}
                                    </Typography>
                                }
                                labelPlacement="end"
                            />
                        </Card>
                    ))
                )}
            </RadioGroup>

            <Stack
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    padding: 2,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    width: '100%',
                }}
            >
                <Stack
                    sx={{
                        gap: 0.5,
                        flex: 1,
                    }}
                >
                    <Typography variant="body2" fontWeight={700}>
                        Bank Name
                    </Typography>
                    <Typography variant="body2">6.20 Interest</Typography>
                </Stack>
                <Button
                    variant="contained"
                    color="info"
                    onClick={() =>
                        setActiveStep(EFixedDepositSteps.otherInstructions)
                    }
                >
                    SKIP
                </Button>
            </Stack>
        </Container>
    )
}

export const OtherInstructions = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()

    const fdOtherInstructions = useForm({
        defaultValues: {
            payable: '',
            instructions: '',
        },
        resolver: yupResolver(
            yup.object({
                payable: yup.string().required('Payable is mandatory'),
                instructions: yup
                    .string()
                    .required('Instructions is mandatory'),
            })
        ),
    })

    const handleOtherInstructionsSubmit = fdOtherInstructions.handleSubmit(
        () => {
            navigate(`/${customerData?.customerId}/fixed-deposits/review`)
        }
    )

    return (
        <Container>
            <FormProvider {...fdOtherInstructions}>
                <Stack direction="column" gap={2} mt={2}>
                    <RadioButtons
                        name="payable"
                        label="Date of Maturity"
                        divider
                        variant="light"
                        options={[
                            {
                                label: 'On maturity',
                                value: 'maturity',
                            },
                            {
                                label: 'Monthly',
                                value: 'monthly',
                            },
                            {
                                label: 'Quaterly',
                                value: 'quaterly',
                            },
                        ]}
                        sx={{
                            gap: 0.5,
                            p: 1,
                        }}
                    />
                    <RadioButtons
                        name="instructions"
                        label="Maturity Instructions"
                        divider
                        variant="light"
                        options={[
                            {
                                label: 'Re-invest',
                                value: 'reinvest',
                            },
                            {
                                label: 'Close FD and credit to bank account',
                                value: 'closefd',
                            },
                        ]}
                        sx={{
                            gap: 0.5,
                            p: 1,
                        }}
                    />
                </Stack>

                <Stack
                    sx={{
                        position: 'fixed',
                        bottom: 0,
                        left: 0,
                        padding: 2,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        width: '100%',
                    }}
                >
                    <Stack
                        sx={{
                            gap: 0.5,
                            flex: 1,
                        }}
                    >
                        <Typography variant="body2" fontWeight={700}>
                            Bank Name
                        </Typography>
                        <Typography variant="body2">6.20 Interest</Typography>
                    </Stack>
                    <Button
                        variant="contained"
                        color="info"
                        type="submit"
                        onClick={handleOtherInstructionsSubmit}
                    >
                        Preview
                    </Button>
                </Stack>
            </FormProvider>
        </Container>
    )
}
