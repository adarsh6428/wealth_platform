import { yupResolver } from '@hookform/resolvers/yup'
import { BorderColorOutlined, OpenInFullOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    FormControlLabel,
    IconButton,
    Stack,
    styled,
    Typography,
} from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import {
    ButtonContainer,
    DarkPaper,
    DateInput,
    DropDown,
    TextInput,
} from 'src/components'
import {
    EAddClientSteps,
    IClientInfo,
    useAddClientContext,
    useGlobalContext,
} from 'src/providers'
import { PersonalDetailFormSchema } from 'src/utilities'

export const KycSummaryDetails = () => {
    const { clientData, activeStep } = useAddClientContext()

    const form = useForm({
        resolver: yupResolver(PersonalDetailFormSchema),
        defaultValues: {
            aadhaarNo: clientData?.aadhaarNo,
            dateOfBirth: clientData?.dateOfBirth,
            fullName: clientData?.fullName,
            panNo: clientData?.panNo,
            gender: clientData?.gender,
            PermanentCommAddressSame: clientData?.PermanentCommAddressSame,
            addresses: [
                {
                    line1: clientData?.addresses[0]?.line1,
                    line2: clientData?.addresses[0]?.line2,
                    state: clientData?.addresses[0]?.state,
                    city: clientData?.addresses[0]?.city,
                    pinCode: clientData?.addresses[0]?.pinCode,
                },
                {
                    line1: clientData?.addresses[
                        clientData.PermanentCommAddressSame ? 0 : 1
                    ]?.line1,
                    line2: clientData?.addresses[
                        clientData.PermanentCommAddressSame ? 0 : 1
                    ]?.line2,
                    state: clientData?.addresses[
                        clientData.PermanentCommAddressSame ? 0 : 1
                    ]?.state,
                    city: clientData?.addresses[
                        clientData.PermanentCommAddressSame ? 0 : 1
                    ]?.city,
                    pinCode:
                        clientData?.addresses[
                            clientData.PermanentCommAddressSame ? 0 : 1
                        ]?.pinCode,
                },
            ],
        },
    })

    const { openFilePreview } = useGlobalContext()

    const { setActiveStep, setIsAddClientOpen, setClientData } =
        useAddClientContext()
    function handleSummarySubmit() {
        console.log(form.getValues())
        setActiveStep(EAddClientSteps.addDetail)
        const formValues = form.getValues()

        setClientData((prevClientData) => {
            const updatedClientData: IClientInfo = {
                ...prevClientData,
                aadhaarNo: formValues.aadhaarNo || '',
                dateOfBirth: formValues.dateOfBirth || new Date(),
                fullName: formValues.fullName || '',
                firstName: clientData?.fullName ?? '',
                middleName: clientData?.middleName ?? '',
                lastName: clientData?.lastName ?? '',
                emailId: clientData?.emailId ?? '',
                mobileNo: prevClientData?.mobileNo ?? 0,
                panNo: formValues.panNo || '',
                gender: formValues.gender || '',
                PermanentCommAddressSame:
                    formValues.PermanentCommAddressSame || false,
                addresses: [
                    {
                        id: '1', // Provide an appropriate ID
                        type: 'permanent',
                        label: 'Permanent Address',
                        line1:
                            formValues.addresses && formValues.addresses[0]
                                ? formValues.addresses[0].line1 || ''
                                : '',
                        line2:
                            formValues.addresses && formValues.addresses[0]
                                ? formValues.addresses[0].line2 || ''
                                : '',
                        line3: '',
                        line4: '',
                        line5: '',
                        city:
                            formValues.addresses && formValues.addresses[0]
                                ? formValues.addresses[0].city ||
                                  prevClientData?.addresses[0].city ||
                                  ''
                                : '',
                        state:
                            formValues.addresses && formValues.addresses[0]
                                ? formValues.addresses[0].state ||
                                  prevClientData?.addresses[0].state ||
                                  ''
                                : '',
                        pinCode:
                            formValues.addresses && formValues.addresses[0]
                                ? formValues.addresses[0].pinCode ||
                                  prevClientData?.addresses[0].pinCode ||
                                  ''
                                : '',
                        isactive: false,
                        isdeleted: false,
                        deletedon: 0,
                        addedon: 0,
                        updatedon: 0,
                    },
                    {
                        id: '2',
                        type: 'communication',
                        label: 'Communication Address',
                        line1:
                            formValues.addresses && formValues.addresses[1]
                                ? formValues.addresses[1].line1 || ''
                                : '',
                        line2:
                            formValues.addresses && formValues.addresses[1]
                                ? formValues.addresses[1].line2 || ''
                                : '',
                        line3: '',
                        line4: '',
                        line5: '',
                        city:
                            formValues.addresses && formValues.addresses[1]
                                ? formValues.addresses[1].city ||
                                  prevClientData?.addresses[1].city ||
                                  ''
                                : '',
                        state:
                            formValues.addresses && formValues.addresses[1]
                                ? formValues.addresses[1].state ||
                                  prevClientData?.addresses[1].state ||
                                  ''
                                : '',
                        pinCode:
                            formValues.addresses && formValues.addresses[1]
                                ? formValues.addresses[1].pinCode ||
                                  prevClientData?.addresses[1].pinCode ||
                                  ''
                                : '',
                        isactive: false,
                        isdeleted: false,
                        deletedon: 0,
                        addedon: 0,
                        updatedon: 0,
                    },
                ],
                docs: prevClientData?.docs || [],
            }

            return updatedClientData
        })
        console.log(clientData)
    }

    function handleSaveAndExit() {
        console.log(form.getValues())
        setIsAddClientOpen(false)
    }
    console.log('address boolean', form.getValues('PermanentCommAddressSame'))

    return (
        <Stack>
            <KycSummaryDetailsStyled>
                <FormProvider {...form}>
                    {activeStep !== EAddClientSteps.addDetail && (
                        <>
                            <Stack className="success-header">
                                <Box
                                    component="img"
                                    src="/assets/images/success.png"
                                />
                                <Typography variant="h4">
                                    Data fetched successfully!
                                </Typography>
                            </Stack>
                            <Card className="kyc-detail-card">
                                <IconButton
                                    href="/.."
                                    className="edit-kyc-info"
                                >
                                    <BorderColorOutlined />
                                </IconButton>
                                <TextInput
                                    name="aadhaarNo"
                                    fullWidth
                                    label="Client's Aadhaar"
                                />
                                <TextInput
                                    name="panNo"
                                    fullWidth
                                    label="Client's pan"
                                />
                            </Card>
                        </>
                    )}
                    <Card className="personal-info-card">
                        <TextInput
                            name="fullName"
                            fullWidth
                            label="Full Name"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <DateInput
                            name="dateOfBirth"
                            fullWidth
                            label="Date Of Birth"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <DropDown
                            name="gender"
                            label="Gender"
                            disabled={activeStep === EAddClientSteps.addDetail}
                            options={[
                                {
                                    label: 'Male',
                                    value: 'M',
                                },
                                {
                                    label: 'Female',
                                    value: 'F',
                                },
                            ]}
                        />
                        <Typography variant="overline">Address</Typography>
                        <Typography variant="overline" fontSize={11}>
                            Permanent Address
                        </Typography>

                        <TextInput
                            fullWidth
                            name="addresses[0].line1"
                            label="Line 1"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <TextInput
                            fullWidth
                            name="addresses[0].line2"
                            label="Line 2"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <TextInput
                            fullWidth
                            name="addresses[0].state"
                            label="State"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <TextInput
                            fullWidth
                            name="addresses[0].city"
                            label="City"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />
                        <TextInput
                            fullWidth
                            name="addresses[0].pinCode"
                            label="Pin Code"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />

                        {activeStep !== EAddClientSteps.addDetail && (
                            <Box component={DarkPaper} padding={2}>
                                <FormControlLabel
                                    {...form.register(
                                        'PermanentCommAddressSame',
                                        {
                                            onChange(event) {
                                                const value =
                                                    event.target.checked
                                                form.setValue(
                                                    'PermanentCommAddressSame',
                                                    value
                                                )
                                                if (value) {
                                                    form.setValue(
                                                        'addresses.1.line1',
                                                        form.watch(
                                                            'addresses.0.line1'
                                                        )
                                                    )
                                                    form.setValue(
                                                        'addresses.1.line2',
                                                        form.watch(
                                                            'addresses.0.line2'
                                                        )
                                                    )
                                                    form.setValue(
                                                        'addresses.1.state',
                                                        form.watch(
                                                            'addresses.0.state'
                                                        )
                                                    )
                                                    form.setValue(
                                                        'addresses.1.city',
                                                        form.watch(
                                                            'addresses.0.city'
                                                        )
                                                    )
                                                    form.setValue(
                                                        'addresses.1.pinCode',
                                                        form.watch(
                                                            'addresses.0.pinCode'
                                                        )
                                                    )
                                                } else {
                                                    form.setValue(
                                                        'addresses.1.line1',
                                                        clientData?.addresses[1]
                                                            .line1 ?? ''
                                                    )
                                                    form.setValue(
                                                        'addresses.1.line2',
                                                        clientData?.addresses[1]
                                                            .line2 ?? ''
                                                    )
                                                    form.setValue(
                                                        'addresses.1.state',
                                                        clientData?.addresses[1]
                                                            .state ?? ''
                                                    )
                                                    form.setValue(
                                                        'addresses.1.city',
                                                        clientData?.addresses[1]
                                                            .city ?? ''
                                                    )
                                                    form.setValue(
                                                        'addresses.1.pinCode',
                                                        clientData?.addresses[1]
                                                            .pinCode ?? ''
                                                    )
                                                }
                                            },
                                        }
                                    )}
                                    control={
                                        <Checkbox
                                            checked={form.watch(
                                                'PermanentCommAddressSame'
                                            )}
                                        />
                                    }
                                    label="Is this address same as current / communication address?"
                                />
                            </Box>
                        )}
                        {((activeStep === EAddClientSteps.addDetail &&
                            clientData?.PermanentCommAddressSame === false) ||
                            activeStep === EAddClientSteps.kyc) && (
                            <>
                                <Typography variant="overline" fontSize={11}>
                                    Communication Address
                                </Typography>

                                <TextInput
                                    fullWidth
                                    // name="addresses[1].line1"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Line 1"
                                    defaultValue={form.watch(
                                        'addresses.1.line1'
                                    )}
                                    {...form.register('addresses.1.line1')}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].line2"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Line 2"
                                    defaultValue={form.watch(
                                        'addresses.1.line2'
                                    )}
                                    {...form.register('addresses.1.line2')}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].state"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="State"
                                    defaultValue={form.watch(
                                        'addresses.1.state'
                                    )}
                                    {...form.register('addresses.1.state')}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].city"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="City"
                                    defaultValue={form.watch(
                                        'addresses.1.city'
                                    )}
                                    {...form.register('addresses.1.city')}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].pinCode"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Pin Code"
                                    defaultValue={form.watch(
                                        'addresses.1.pinCode'
                                    )}
                                    {...form.register('addresses.1.pinCode')}
                                />
                            </>
                        )}
                    </Card>
                    {activeStep !== EAddClientSteps.addDetail && (
                        <Card sx={{ padding: 1 }}>
                            {clientData?.docs.map((card, cardIndex) => (
                                <Card
                                    key={card.type}
                                    id={card.type}
                                    className="card"
                                >
                                    <Box
                                        display="flex"
                                        justifyContent="space-between"
                                        padding={2}
                                    >
                                        <Typography
                                            textTransform="uppercase"
                                            variant="h6"
                                        >
                                            {card.type}
                                        </Typography>
                                        <IconButton
                                            onClick={() =>
                                                openFilePreview({
                                                    files:
                                                        card?.artifacts ?? [],
                                                })
                                            }
                                        >
                                            <OpenInFullOutlined />
                                        </IconButton>
                                    </Box>
                                </Card>
                            ))}
                        </Card>
                    )}
                </FormProvider>
            </KycSummaryDetailsStyled>
            {activeStep === EAddClientSteps.kyc && (
                <ButtonContainer>
                    <Button
                        onClick={() => handleSaveAndExit()}
                        sx={{ flex: { xs: 1, md: 'none' } }}
                        variant="outlined"
                        color="secondary"
                    >
                        Save and Exit
                    </Button>
                    <Button
                        onClick={form.handleSubmit(handleSummarySubmit)}
                        sx={{ flex: { xs: 1, md: 'none' } }}
                        variant="contained"
                        color="info"
                    >
                        Next Step
                    </Button>
                </ButtonContainer>
            )}
        </Stack>
    )
}

const KycSummaryDetailsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(3),
    padding: theme.spacing(2),
    '.success-header': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing(2),
        h4: {
            width: 'min-content',
        },
    },
    '.kyc-detail-card': {
        padding: theme.spacing(2),
        paddingTop: theme.spacing(3),
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),

        '.edit-kyc-info': {
            position: 'absolute',
            right: 0,
            top: 0,
        },
    },
    '.personal-info-card': {
        padding: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
    },
}))
