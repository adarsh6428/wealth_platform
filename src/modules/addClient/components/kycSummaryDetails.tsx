import { BorderColorOutlined } from '@mui/icons-material'
import { Box, Card, IconButton, Stack, Typography, styled } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { DateInput, DropDown, TextInput } from 'src/components'
import { useAddClientContext } from 'src/providers'

export const KycSummaryDetails = () => {
    const { clientData } = useAddClientContext()
    const form = useForm<{
        aadhaarNo: string
        panNo: string
        fullName: string
        dateOfBirth: Date
        gender: string
    }>({
        defaultValues: {
            aadhaarNo: clientData?.aadhaarNo,
            dateOfBirth: clientData?.dateOfBirth,
            fullName: clientData?.fullName,
            panNo: clientData?.panNo,
            gender: clientData?.gender,
        },
    })

    return (
        <KycSummaryDetailsStyled>
            <FormProvider {...form}>
                <Stack className="success-header">
                    <Box component="img" src="/assets/images/success.png" />
                    <Typography variant="h4">
                        Data fetched successfully!
                    </Typography>
                </Stack>
                <Card className="kyc-detail-card">
                    <IconButton className="edit-kyc-info">
                        <BorderColorOutlined />
                    </IconButton>
                    <TextInput
                        name="aadhaarNo"
                        fullWidth
                        label="Client's Aadhar"
                    />
                    <TextInput
                        name="dateOfBirth"
                        fullWidth
                        label="Client's pan"
                    />
                </Card>
                <Card className="personal-info-card">
                    <TextInput name="fullName" fullWidth label="Full Name" />
                    <DateInput
                        name="dateOfBirth"
                        fullWidth
                        label="Date Of Birth"
                    />
                    <DropDown
                        name="hello"
                        options={[
                            {
                                label: 'Male',
                                value: 'M',
                            },
                        ]}
                    />
                    {/* <TextInput
                    fullWidth
                    control={control}
                    label="Client's pan"
                    {...register('hello')}
                /> */}
                </Card>
            </FormProvider>

            {/* <Box className="form-container">
                <Stack>
                    <Card className="summary-creds">
                        <Box
                            display="flex"
                            sx={{
                                justifyContent: {
                                    xs: 'end',
                                    md: 'space-between',
                                },
                            }}
                        >
                            <Typography
                                variant="h6"
                                sx={{ display: { xs: 'none', md: 'block' } }}
                            >
                                KYC Credentials
                            </Typography>
                            <IconButton
                                onClick={() =>
                                    setIsSummaryEditable((prev) => !prev)
                                }
                            >
                                <BorderColorOutlined />
                            </IconButton>
                        </Box>
                        <Stack
                            gap={2}
                            sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', md: 'row' },
                            }}
                        >
                            <Box flex={1}>
                                <InputWrapper label="Client's Aadhar">
                                    <TextField
                                        disabled={isSummaryEditable}
                                        {...registerSummary('clientAadhar')}
                                    />
                                </InputWrapper>
                            </Box>

                            <Box flex={1}>
                                <InputWrapper label="Client's PAN">
                                    <TextField
                                        disabled={isSummaryEditable}
                                        {...registerSummary('clientPan')}
                                    />
                                </InputWrapper>
                            </Box>
                        </Stack>
                    </Card>
                </Stack>
                <Stack className="row-container">
                    <Card className="summary-creds">
                        <InputWrapper label="Full Name">
                            <TextField
                                disabled={isSummaryEditable}
                                {...registerSummary('clientName')}
                            />
                        </InputWrapper>
                        <InputWrapper label="Date of Birth">
                            <TextField
                                disabled={isSummaryEditable}
                                {...registerSummary('clientDob')}
                            />
                        </InputWrapper>
                        <InputWrapper label="Gender">
                            <TextField
                                disabled={isSummaryEditable}
                                {...registerSummary('gender')}
                            />
                        </InputWrapper>
                        <InputWrapper label="Address">
                            <TextField
                                disabled={isSummaryEditable}
                                {...registerSummary('clientAddress')}
                            />
                        </InputWrapper>

                        <Box className="checkbox-container">
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        {...registerSummary(
                                            'addressConfirmation'
                                        )}
                                    />
                                }
                                label={
                                    <Typography
                                        lineHeight="24px !important"
                                        variant="h6"
                                        fontWeight={400}
                                        textTransform="inherit"
                                    >
                                        Is this address same as current /
                                        communication address?
                                    </Typography>
                                }
                            />
                        </Box>
                    </Card>

                    <Card className="summary-creds">
                        <Box
                            padding={1}
                            display="flex"
                            justifyContent="space-between"
                        >
                            <Typography>Aadhar Card</Typography>
                            <OpenInFullRounded />
                        </Box>
                        <Box
                            padding={1}
                            display="flex"
                            justifyContent="space-between"
                        >
                            <Typography>Voting Card</Typography>
                            <OpenInFullRounded />
                        </Box>
                        <Box
                            padding={1}
                            display="flex"
                            justifyContent="space-between"
                        >
                            <Typography>PAN Card</Typography>
                            <OpenInFullRounded />
                        </Box>
                    </Card>
                </Stack>
            </Box>
            <Box className="button-container">
                <Button variant="outlined" color="info">
                    Save and Exit
                </Button>
                <Button
                    onClick={handleSummarySubmit(onSummaryDetailsSubmit)}
                    variant="contained"
                    color="secondary"
                >
                    Next Step
                </Button>
            </Box> */}
        </KycSummaryDetailsStyled>
    )
}

const KycSummaryDetailsStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(3),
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
    // '.header': {
    //     display: 'flex',
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     gap: theme.spacing(2),
    //     '.text-content': {
    //         flex: 0,
    //     },
    //     [theme.breakpoints.up('md')]: {
    //         justifyContent: 'start',
    //         '.text-content': {
    //             flex: 'none',
    //         },
    //     },
    // },
    // '.form-container': {
    //     display: 'flex',
    //     flexDirection: 'column',
    //     gap: theme.spacing(3),
    //     '.row-container': {
    //         display: 'flex',
    //         gap: theme.spacing(2),
    //         flexDirection: 'column',
    //         [theme.breakpoints.up('md')]: {
    //             flexDirection: 'row',
    //         },
    //     },
    //     '.summary-creds': {
    //         padding: theme.spacing(1.5),
    //         // flex:1,
    //         [theme.breakpoints.up('md')]: {
    //             flex: 1,
    //         },
    //         '.checkbox-container': {
    //             marginTop: theme.spacing(3),
    //             borderRadius: 4,
    //             backgroundColor: theme.palette.background.default,
    //             padding: theme.spacing(2),
    //         },
    //     },
    // },
    // '.button-container': {
    //     marginTop: 'auto',
    //     padding: theme.spacing(2),
    //     bottom: 0,
    //     left: 0,
    //     backgroundColor: theme.palette.background.default,
    //     width: '100%',
    //     gap: theme.spacing(2),
    //     display: 'flex',
    //     justifyContent: 'space-between',
    //     '> button': { flex: 1 },
    //     [theme.breakpoints.up('md')]: {
    //         '> button': { flex: 'none' },
    //     },
    // },
}))
