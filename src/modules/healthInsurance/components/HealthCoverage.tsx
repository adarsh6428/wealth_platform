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
import { useFormContext } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { DropDown } from 'src/components'
import { useClientFamily } from 'src/modules/clientProfile'
import { useCustomerContext } from 'src/providers'
import { diseases } from '../health.constants'
import { HealthHeader } from './Common'

export function HealthCoverage() {
    const navigate = useNavigate()
    const { customerId, insuranceType } = useParams()
    const { customerData } = useCustomerContext()
    const { familyDetails } = useClientFamily()

    const form = useFormContext()

    const proposerInsuredOptions = [
        {
            label: `${customerData?.firstName} (Self)`,
            value: customerData?.customerId ?? '',
        },
        ...familyDetails.flatMap((memberType) =>
            memberType.value.map((memberInfo) => ({
                label: memberInfo.name,
                value: memberInfo.customerId,
            }))
        ),
    ]

    const handleDiseasesSelect = (value: string) => {
        if (form.watch('InsuredMembersDiseases')?.includes(value)) {
            form.setValue(
                'InsuredMembersDiseases',
                form
                    .watch('InsuredMembersDiseases')
                    ?.filter((item: string) => item !== value)
            )
        } else {
            form.setValue('InsuredMembersDiseases', [
                ...(form.watch('InsuredMembersDiseases') ?? []),
                value,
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
                        {/* // TODO: Fix the dieseases value to be sent on API */}
                        <Card sx={{ p: 1 }}>
                            {diseases.map((dis, i) => (
                                <Box
                                    key={dis.value}
                                    display="flex"
                                    alignItems="center"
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
                                                    !!form
                                                        .watch(
                                                            'InsuredMembersDiseases'
                                                        )
                                                        ?.includes(dis.label)
                                                }
                                                onChange={() => {
                                                    handleDiseasesSelect(
                                                        dis.label
                                                    )
                                                }}
                                            />
                                        }
                                        label={dis.label}
                                        sx={{
                                            '& .MuiButtonBase-root': {
                                                color: 'common.white',
                                            },
                                        }}
                                    />
                                </Box>
                            ))}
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
                                'supersecretdefaultvalue' ||
                            !(form.watch('InsuredMembersDiseases')?.length > 0)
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
