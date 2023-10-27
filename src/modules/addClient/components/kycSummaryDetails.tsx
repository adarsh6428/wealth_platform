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
    Typography,
    styled,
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
import { kycSummaryResolver } from 'src/utilities'
import { useKycSummaryDetails } from '../hooks/useKycSummaryDetails'

export const KycSummaryDetails = () => {
    const { clientData, activeStep, isSkippingKyc } = useAddClientContext()
    const { PersonalDetailFormSchema } = kycSummaryResolver(isSkippingKyc)

    // const form = useForm({
    //     resolver: yupResolver(PersonalDetailFormSchema),
    //     defaultValues: {
    //         aadhaarNo: clientData?.aadhaarCardNumber,
    //         dateOfBirth: clientData?.dob,
    //         fullName: clientData?.fullName,
    //         panNo: clientData?.panCardNumber,
    //         gender: clientData?.gender,
    //         PermanentCommAddressSame: clientData?.PermanentCommAddressSame,
    //         addresses: [
    //             {
    //                 line1: clientData?.addresses[0]?.addressline1,
    //                 line2: clientData?.addresses[0]?.addressline2,
    //                 state: clientData?.addresses[0]?.statename,
    //                 city: clientData?.addresses[0]?.cityname,
    //                 pinCode: clientData?.addresses[0]?.pinCode,
    //             },
    //             {
    //                 line1: clientData?.addresses[
    //                     clientData.PermanentCommAddressSame ? 0 : 1
    //                 ]?.addressline1,
    //                 line2: clientData?.addresses[
    //                     clientData.PermanentCommAddressSame ? 0 : 1
    //                 ]?.addressline2,
    //                 state: clientData?.addresses[
    //                     clientData.PermanentCommAddressSame ? 0 : 1
    //                 ]?.statename,
    //                 city: clientData?.addresses[
    //                     clientData.PermanentCommAddressSame ? 0 : 1
    //                 ]?.cityname,
    //                 pinCode:
    //                     clientData?.addresses[
    //                         clientData.PermanentCommAddressSame ? 0 : 1
    //                     ]?.pinCode,
    //             },
    //         ],
    //     },
    // })

    const { openFilePreview } = useGlobalContext()

    const { setActiveStep, setIsAddClientOpen, setClientData } =
        useAddClientContext()

    // function handleSummarySubmit() {
    //     console.log(form.getValues())
    //     setActiveStep(EAddClientSteps.addDetail)
    //     const formValues = form.getValues()

    //     setClientData((prevClientData) => {
    //         const updatedClientData: IClientInfo = {
    //             ...prevClientData,
    //             aadhaarCardNumber: formValues.aadhaarNo || '',
    //             dob: formValues.dateOfBirth || new Date(),
    //             fullName: formValues.fullName || '',
    //             firstName: clientData?.fullName ?? '',
    //             middleName: clientData?.middleName ?? '',
    //             lastName: clientData?.lastName ?? '',
    //             emailId: clientData?.emailId ?? '',
    //             mobileNo: prevClientData?.mobileNo ?? 0,
    //             panCardNumber: formValues.panNo || '',
    //             gender: formValues.gender || '',
    //             permanentCommonAddressSame:
    //                 formValues.permanentCommonAddressSame || false,
    //             addresses: [
    //                 {
    //                     id: '1', // Provide an appropriate ID
    //                     type: 'permanent',
    //                     label: 'Permanent Address',
    //                     addressline1:
    //                         formValues.addresses && formValues.addresses[0]
    //                             ? formValues.addresses[0].line1 || ''
    //                             : '',
    //                     addressline2:
    //                         formValues.addresses && formValues.addresses[0]
    //                             ? formValues.addresses[0].line2 || ''
    //                             : '',
    //                     addressline3: '',
    //                     addressline4: '',
    //                     addressline5: '',
    //                     cityname:
    //                         formValues.addresses && formValues.addresses[0]
    //                             ? formValues.addresses[0].city ||
    //                               prevClientData?.addresses[0].cityname ||
    //                               ''
    //                             : '',
    //                     statename:
    //                         formValues.addresses && formValues.addresses[0]
    //                             ? formValues.addresses[0].state ||
    //                               prevClientData?.addresses[0].statename ||
    //                               ''
    //                             : '',
    //                     pinCode:
    //                         formValues.addresses && formValues.addresses[0]
    //                             ? formValues.addresses[0].pinCode ||
    //                               prevClientData?.addresses[0].pinCode ||
    //                               ''
    //                             : '',
    //                     isactive: false,
    //                     isdeleted: false,
    //                     deletedon: 0,
    //                     addedon: 0,
    //                     updatedon: 0,
    //                 },
    //                 {
    //                     id: '2',
    //                     type: 'communication',
    //                     label: 'Communication Address',
    //                     addressline1:
    //                         formValues.addresses && formValues.addresses[1]
    //                             ? formValues.addresses[1].line1 || ''
    //                             : '',
    //                     addressline2:
    //                         formValues.addresses && formValues.addresses[1]
    //                             ? formValues.addresses[1].line2 || ''
    //                             : '',
    //                     addressline3: '',
    //                     addressline4: '',
    //                     addressline5: '',
    //                     cityname:
    //                         formValues.addresses && formValues.addresses[1]
    //                             ? formValues.addresses[1].city ||
    //                               prevClientData?.addresses[1].cityname ||
    //                               ''
    //                             : '',
    //                     statename:
    //                         formValues.addresses && formValues.addresses[1]
    //                             ? formValues.addresses[1].state ||
    //                               prevClientData?.addresses[1].statename ||
    //                               ''
    //                             : '',
    //                     pinCode:
    //                         formValues.addresses && formValues.addresses[1]
    //                             ? formValues.addresses[1].pinCode ||
    //                               prevClientData?.addresses[1].pinCode ||
    //                               ''
    //                             : '',
    //                     isactive: false,
    //                     isdeleted: false,
    //                     deletedon: 0,
    //                     addedon: 0,
    //                     updatedon: 0,
    //                 },
    //             ],
    //             docs: prevClientData?.docs || [],
    //         }

    //         return updatedClientData
    //     })
    //     console.log(clientData)
    // }

    function handleSaveAndExit() {
        // console.log(form.getValues())
        setIsAddClientOpen(false)
    }
    const { kycSummaryForm, onSummaryDetailsSubmit } = useKycSummaryDetails()
    return (
        <Stack>
            <KycSummaryDetailsStyled>
                <FormProvider {...kycSummaryForm}>
                    {activeStep !== EAddClientSteps.addDetail && clientData && (
                        <Stack className="success-header">
                            <Box
                                component="img"
                                src="/assets/images/success.png"
                            />
                            <Typography variant="h4">
                                Data fetched successfully!
                            </Typography>
                        </Stack>
                    )}
                    {activeStep !== EAddClientSteps.addDetail && (
                        <Card className="kyc-detail-card">
                            <IconButton href="/.." className="edit-kyc-info">
                                <BorderColorOutlined />
                            </IconButton>
                            <TextInput
                                name="aadhaarNo"
                                fullWidth
                                label="Client's Aadhaar"
                                type="number"
                            />
                            <TextInput
                                name="panNo"
                                fullWidth
                                label="Client's pan"
                                inputProps={{ maxLength: 10 }}
                            />
                        </Card>
                    )}

                    <Card className="personal-info-card">
                        <Stack direction="row" gap={2}>
                            <DropDown
                                name="title"
                                label="Title"
                                disabled={
                                    activeStep === EAddClientSteps.addDetail
                                }
                                options={[
                                    {
                                        label: 'Mr',
                                        value: 'mr',
                                    },
                                    {
                                        label: 'Mrs',
                                        value: 'mrs',
                                    },
                                    {
                                        label: 'Miss',
                                        value: 'miss',
                                    },
                                ]}
                            />

                            <TextInput
                                name="fullName"
                                fullWidth
                                label="Full Name"
                                disabled={
                                    activeStep === EAddClientSteps.addDetail
                                }
                            />
                        </Stack>
                        <DateInput
                            name="dateOfBirth"
                            fullWidth
                            label="Date Of Birth"
                            disabled={activeStep === EAddClientSteps.addDetail}
                            disableFuture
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
                                {
                                    label: 'Transgender',
                                    value: 'T',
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
                            type="number"
                            fullWidth
                            name="addresses[0].pinCode"
                            label="Pin Code"
                            disabled={activeStep === EAddClientSteps.addDetail}
                        />

                        {activeStep !== EAddClientSteps.addDetail && (
                            <Box component={DarkPaper} padding={2}>
                                <FormControlLabel
                                    {...kycSummaryForm.register(
                                        'permanentCommonAddressSame',
                                        {
                                            onChange(event) {
                                                const value =
                                                    event.target.checked
                                                kycSummaryForm.setValue(
                                                    'permanentCommonAddressSame',
                                                    value
                                                )
                                                if (value) {
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.line1',
                                                        kycSummaryForm.watch(
                                                            'addresses.0.line1'
                                                        )
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.line2',
                                                        kycSummaryForm.watch(
                                                            'addresses.0.line2'
                                                        )
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.state',
                                                        kycSummaryForm.watch(
                                                            'addresses.0.state'
                                                        )
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.city',
                                                        kycSummaryForm.watch(
                                                            'addresses.0.city'
                                                        )
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.pinCode',
                                                        kycSummaryForm.watch(
                                                            'addresses.0.pinCode'
                                                        )
                                                    )
                                                } else {
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.line1',
                                                        clientData?.addresses[1]
                                                            .addressline1 ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.line2',
                                                        clientData?.addresses[1]
                                                            .addressline2 ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.state',
                                                        clientData?.addresses[1]
                                                            .statename ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
                                                        'addresses.1.city',
                                                        clientData?.addresses[1]
                                                            .cityname ?? ''
                                                    )
                                                    kycSummaryForm.setValue(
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
                                            checked={kycSummaryForm.watch(
                                                'permanentCommonAddressSame'
                                            )}
                                        />
                                    }
                                    label="Is this address same as current / communication address?"
                                />
                            </Box>
                        )}
                        {((activeStep === EAddClientSteps.addDetail &&
                            clientData?.permanentCommonAddressSame === false) ||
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
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.line1'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.line1'
                                    )}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].line2"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Line 2"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.line2'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.line2'
                                    )}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].state"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="State"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.state'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.state'
                                    )}
                                />
                                <TextInput
                                    fullWidth
                                    // name="addresses[1].city"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="City"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.city'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.city'
                                    )}
                                />
                                <TextInput
                                    fullWidth
                                    type="number"
                                    // name="addresses[1].pinCode"
                                    disabled={
                                        activeStep === EAddClientSteps.addDetail
                                    }
                                    label="Pin Code"
                                    defaultValue={kycSummaryForm.watch(
                                        'addresses.1.pinCode'
                                    )}
                                    {...kycSummaryForm.register(
                                        'addresses.1.pinCode'
                                    )}
                                />
                            </>
                        )}
                    </Card>
                    {activeStep !== EAddClientSteps.addDetail && clientData && (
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
                        onClick={onSummaryDetailsSubmit}
                        // onClick={() => handleSummarySubmit()}
                        sx={{ flex: { xs: 1, md: 'none' } }}
                        variant="contained"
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
