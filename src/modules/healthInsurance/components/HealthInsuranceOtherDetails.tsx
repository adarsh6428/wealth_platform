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
import { DropDown, RadioButtons } from 'src/components'
import { useClientFamily } from 'src/modules/clientProfile'
import { useCustomerContext } from 'src/providers'
import { diseases } from '../health.constants'

export const HealthInsuranceOtherDetails = () => {
    const navigate = useNavigate()
    const { customerId, insuranceType } = useParams()

    // const updateHealthObject = useHealthApiValues()
    // const { apiHeaderData } = useHealthContext()

    // const handleCoverTypeChange = (
    //     event: React.ChangeEvent<HTMLInputElement>
    // ) => {
    //     const updatedValue = event.target.value
    //     const updatedPolicyDetails = (
    //         apiHeaderData as IHealthApiSetObjectState
    //     ).PolicyDetails.map((entry) =>
    //         entry.key === '@COVERAGETYPE'
    //             ? { ...entry, value: updatedValue }
    //             : entry
    //     )

    //     setSelectedCoverType(updatedValue)
    //     updateHealthObject('PolicyDetails', updatedPolicyDetails)
    // }

    // TODO: Interface IHealthApiSetObjectState
    // const [selectedCoverType, setSelectedCoverType] = useState(
    //     (apiHeaderData as IHealthApiSetObjectState).PolicyDetails.find(
    //         (item) => item.key === '@COVERAGETYPE'
    //     )?.value || ''
    // )

    const form = useFormContext()
    const { customerData } = useCustomerContext()
    const { familyDetails } = useClientFamily()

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

    const handleHealthFormSubmit = () => {
        form.handleSubmit(() => {
            navigate(`/${customerId}/health-insurance/${insuranceType}/plans`)
        })()
    }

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

    return (
        <HealthOtherDetailsStyle>
            <Container>
                <Box sx={{ marginTop: 2, marginBottom: 10 }}>
                    <Typography variant="h5">Other Details</Typography>

                    <Stack gap={2}>
                        <DropDown
                            name="proposerInsured"
                            label="Proposer & Insured"
                            options={proposerInsuredOptions}
                            placeholder="Proposer & Insured"
                        />

                        <RadioButtons
                            name="coverType"
                            label="Cover Type"
                            divider
                            variant="light"
                            options={[
                                {
                                    label: 'Family Floater',
                                    value: 'INFF',
                                },
                                {
                                    label: 'Multi - Individual',
                                    value: 'INDI',
                                },
                            ]}
                            sx={{
                                gap: 0,
                                p: 1,
                                '& .MuiFormControlLabel-root': {
                                    my: 0.5,
                                },
                            }}
                        />
                    </Stack>

                    <Box className="other-details-box">
                        To-be insured members suffering from any of the
                        following diseases?
                    </Box>
                    <Card sx={{ p: 1 }}>
                        {diseases.map((dis, i) => (
                            <Box
                                key={dis.value}
                                display="flex"
                                alignItems="center"
                                borderTop={i === 0 ? 0 : '1px solid #E2E8F0;'}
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
                                                handleDiseasesSelect(dis.label)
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
                    <Stack className="footer-btn">
                        <Button
                            sx={{ flex: 1 }}
                            variant="contained"
                            color="info"
                            onClick={() => handleHealthFormSubmit()}
                        >
                            Show Plans
                        </Button>
                    </Stack>
                </Box>
            </Container>
        </HealthOtherDetailsStyle>
    )
}

const HealthOtherDetailsStyle = styled(Box)(({ theme }) => ({
    '.other-details-box': {
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(1),
        fontSize: '11px',
    },
    '.other-select-dropdown': {
        backgroundColor: theme.palette.background.paper,
        borderRadius: theme.spacing(1.25),
        padding: theme.spacing(1, 2),
    },
    '.other-form-radio-element': {
        '& .MuiButtonBase-root': {
            color: theme.palette.common.white,
        },
        padding: theme.spacing(1, 0),
    },
    '.footer-btn': {
        position: 'fixed',
        bottom: 0,
        width: '100%',
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        background: theme.palette.common.black,
        [theme.breakpoints.up('md')]: {
            position: 'relative',
        },
    },
}))
