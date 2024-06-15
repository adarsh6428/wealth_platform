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
import { subYears } from 'date-fns'
import {
    AutoCompleteInput,
    DateInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { diseases } from '../../health.constants'
import { useCoverageOtherDetails } from '../../hooks'

export const HealthInsuranceOtherDetails = () => {
    const {
        form,
        apiHealthData,
        formDiseaesStatus,
        handleDiseasesSelect,
        proposerInsuredOptions,
        handleHealthFormSubmit,
    } = useCoverageOtherDetails()

    return (
        <HealthOtherDetailsStyle>
            <Container>
                <Box sx={{ marginTop: 2, marginBottom: 10 }}>
                    <Typography variant="h5">Other Details</Typography>

                    <Stack gap={2}>
                        <AutoCompleteInput
                            name="proposerInsured"
                            label="Proposer & Insured"
                            options={proposerInsuredOptions}
                            placeholder="Proposer & Insured"
                            variant="light"
                            multiple
                        />

                        <RadioButtons
                            name="coverType"
                            label="Cover Type"
                            divider
                            variant="light"
                            options={[
                                // Show INDI when only 1 is selected
                                ...(apiHealthData?.InsuredDetails.length === 1
                                    ? [
                                          {
                                              label: 'Individual',
                                              value: 'INDI',
                                          },
                                      ]
                                    : []),

                                {
                                    label: 'Family Floater',
                                    value: 'INFF',
                                },
                                {
                                    label: 'Multi - Individual',
                                    value: 'INFI',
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
                            <Stack
                                key={dis.value}
                                borderTop={i === 0 ? 0 : '1px solid #E2E8F0;'}
                                py={0.5}
                            >
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            value={dis.value}
                                            checked={
                                                !!formDiseaesStatus?.find(
                                                    (item: {
                                                        diseaseName: string
                                                    }) =>
                                                        item.diseaseName ===
                                                        dis.label
                                                )
                                            }
                                            onChange={() => {
                                                handleDiseasesSelect(dis.label)
                                            }}
                                        />
                                    }
                                    disabled={
                                        (formDiseaesStatus?.length > 0 &&
                                            dis.label === 'None of Above' &&
                                            !formDiseaesStatus?.find(
                                                (item: {
                                                    diseaseName: string
                                                }) =>
                                                    item.diseaseName ===
                                                    'None of Above'
                                            )) ||
                                        (formDiseaesStatus?.find(
                                            (item: { diseaseName: string }) =>
                                                item.diseaseName ===
                                                'None of Above'
                                        ) &&
                                            !(dis.label === 'None of Above'))
                                    }
                                    label={dis.label}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                        '& .MuiButtonBase-root.Mui-disabled': {
                                            color: '#999',
                                        },
                                        '& .MuiTypography-body1.Mui-disabled': {
                                            color: '#999',
                                        },
                                    }}
                                />
                                {formDiseaesStatus?.find(
                                    (item: { diseaseName: string }) =>
                                        item.diseaseName === dis.label &&
                                        item.diseaseName !== 'None of Above'
                                ) ? (
                                    <Stack gap={1} mb={2}>
                                        <DateInput
                                            name={`insuredMembersDiseases.${formDiseaesStatus?.findIndex(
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
                                            minDate={subYears(new Date(), 100)}
                                            maxDate={new Date()}
                                        />
                                        <TextInput
                                            name={`insuredMembersDiseases.${formDiseaesStatus?.findIndex(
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
                                    form.formState.errors.insuredMembersDiseases
                                        ?.message as string
                                }
                            </Typography>
                        ) : null}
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
