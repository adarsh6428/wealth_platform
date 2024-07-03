import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    FormControlLabel,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import {
    DateInput,
    DropDown,
    PLACEHOLDER_VALUE,
    TextInput,
} from 'src/components'
import { useClientFamily } from 'src/modules/clientProfile'
import { useCustomerContext } from 'src/providers'
import { diseases } from '../../health.constants'
import { HealthHeader } from '../Common'

export function HealthCoverage() {
    const navigate = useNavigate()
    const { customerId, insuranceType } = useParams()
    const { customerData } = useCustomerContext()
    const { familyDetails } = useClientFamily()

    const form = useFormContext()
    const formStatus = form.watch('insuredMembersDiseases')

    const proposerInsuredOptions = useMemo(
        () => [
            {
                label: `${customerData?.firstName} (Self)`,
                value: customerData?.customerId ?? '',
            },
            ...(familyDetails ?? []).flatMap((memberType) =>
                memberType.value.map((memberInfo) => ({
                    label: memberInfo.name,
                    value: memberInfo.customerId,
                }))
            ),
        ],
        [customerData?.customerId, customerData?.firstName, familyDetails]
    )

    const handleDiseasesSelect = (value: string) => {
        const currentObj = formStatus?.find(
            (item: { diseaseName: string }) => item.diseaseName === value
        )
        if (currentObj) {
            form.setValue(
                'insuredMembersDiseases',
                formStatus?.filter(
                    (item: { diseaseName: string }) =>
                        item.diseaseName !== value
                )
            )
        } else {
            form.setValue('insuredMembersDiseases', [
                ...(formStatus ?? []),
                {
                    diseaseName: value,
                    diseaseStartMonth: null,
                    dieasesPrescriptionDetails: '',
                },
            ])
        }
    }

    return (
        <HealthCoverageStyles>
            <HealthHeader />
            <Container>
                <Stack gap={2}>
                    <DropDown
                        name="proposerInsured"
                        label="Proposer & Insured"
                        options={proposerInsuredOptions}
                        placeholder="Proposer & Insured"
                    />
                    <Box>
                        <Typography variant="body1" fontWeight={700}>
                            To-be insured member suffering from any of the
                            following diseases?
                        </Typography>
                        <Card sx={{ p: 1 }}>
                            {diseases.map((dis, i) => (
                                <Stack
                                    key={dis.value}
                                    borderTop={
                                        i === 0 ? 0 : '1px solid #E2E8F0;'
                                    }
                                    py={0.5}
                                >
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                value={dis.value}
                                                checked={
                                                    !!formStatus?.find(
                                                        (item: {
                                                            diseaseName: string
                                                        }) =>
                                                            item.diseaseName ===
                                                            dis.label
                                                    )
                                                }
                                                onChange={() => {
                                                    handleDiseasesSelect(
                                                        dis.label
                                                    )
                                                }}
                                            />
                                        }
                                        disabled={
                                            (formStatus?.length > 0 &&
                                                dis.label === 'None of Above' &&
                                                !formStatus?.find(
                                                    (item: {
                                                        diseaseName: string
                                                    }) =>
                                                        item.diseaseName ===
                                                        'None of Above'
                                                )) ||
                                            (formStatus?.find(
                                                (item: {
                                                    diseaseName: string
                                                }) =>
                                                    item.diseaseName ===
                                                    'None of Above'
                                            ) &&
                                                !(
                                                    dis.label ===
                                                    'None of Above'
                                                ))
                                        }
                                        label={dis.label}
                                        sx={{
                                            '& .MuiButtonBase-root': {
                                                color: 'common.white',
                                            },
                                            '& .MuiButtonBase-root.Mui-disabled':
                                                {
                                                    color: '#999',
                                                },
                                            '& .MuiTypography-body1.Mui-disabled':
                                                {
                                                    color: '#999',
                                                },
                                        }}
                                    />
                                    {formStatus?.find(
                                        (item: { diseaseName: string }) =>
                                            item.diseaseName === dis.label &&
                                            item.diseaseName !== 'None of Above'
                                    ) ? (
                                        <Stack gap={1} mb={2}>
                                            <DateInput
                                                name={`insuredMembersDiseases.${formStatus?.findIndex(
                                                    (item: {
                                                        diseaseName: string
                                                    }) =>
                                                        item.diseaseName ===
                                                        dis.label
                                                )}.diseaseStartMonth`}
                                                views={['year', 'month']}
                                                openTo="month"
                                                placeholder="Select Date"
                                                label="Select Discussion Date"
                                                variant="dark"
                                                maxDate={new Date()}
                                            />
                                            <TextInput
                                                name={`insuredMembersDiseases.${formStatus?.findIndex(
                                                    (item: {
                                                        diseaseName: string
                                                    }) =>
                                                        item.diseaseName ===
                                                        dis.label
                                                )}.dieasesPrescriptionDetails`}
                                                label="Precription Details"
                                                placeholder="Enter some prescription details"
                                                multiline
                                                minRows={3}
                                            />
                                        </Stack>
                                    ) : null}
                                </Stack>
                            ))}
                            {form.formState.errors.insuredMembersDiseases
                                ?.message ? (
                                <Typography
                                    variant="body2"
                                    color="common.redWarning"
                                >
                                    {
                                        form.formState.errors
                                            .insuredMembersDiseases
                                            ?.message as string
                                    }
                                </Typography>
                            ) : null}
                        </Card>
                    </Box>
                </Stack>
                <Stack className="footer-btn">
                    <Button
                        sx={{ flex: 1 }}
                        variant="contained"
                        color="info"
                        disabled={
                            form.watch('proposerInsured') ===
                                PLACEHOLDER_VALUE ||
                            !(form.watch('insuredMembersDiseases')?.length > 0)
                        }
                        onClick={() =>
                            navigate(
                                `/${customerId}/health-insurance/${insuranceType}/coverage-steps`
                            )
                        }
                    >
                        Next Step
                    </Button>
                </Stack>
            </Container>
        </HealthCoverageStyles>
    )
}

export const HealthCoverageStyles = styled(Box)(({ theme }) => ({
    '.footer-btn': {
        position: 'fixed',
        bottom: 0,
        width: '100%',
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            position: 'relative',
        },
    },
}))
