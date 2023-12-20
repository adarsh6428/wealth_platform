import { yupResolver } from '@hookform/resolvers/yup'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'
import {
    Box,
    Button,
    Divider,
    FormControl,
    FormControlLabel,
    FormLabel,
    Grid,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { DropDown, TextInput } from 'src/components'
import { yup } from 'src/utilities'

export const AddBankAccount = () => {
    const theme = useTheme()

    const form = useForm({
        defaultValues: {
            accountName: '',
            accountNumber: '',
            accountType: '',
            ifscCode: '',
            setDefault: 'Yes',
            micr: '',
            preferredModeCommunication: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                accountName: yup
                    .string()
                    .required('Account Number is required'),
                accountNumber: yup.string().required('Aadhaar is required'),
                accountType: yup.string().required('Account Type is required'),
                ifscCode: yup.string().required('IFSC Code is required'),
                setDefault: yup.string(),
                micr: yup.string(),
                preferredModeCommunication: yup
                    .string()
                    .required('Select preferred Mode of communication'),
            })
        ),
    })

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form

    const onFormSubmit = () => {
        console.log('submitted')
    }

    return (
        <AddAgentBankAccountStyles>
            <Box sx={{ padding: '40px' }}>
                <Typography className="kyc-title">
                    Bank A/C details to receive incentives & payments..
                </Typography>

                <Box className="add-bank-container">
                    <Stack className="bank-account-list">
                        <List className="bank-account-list-item">
                            <ListItem>
                                <ListItemText
                                    className="main-text"
                                    primary="Bank Account 1"
                                />
                            </ListItem>
                            <Divider variant="middle" />
                            <ListItem>
                                <ListItemText
                                    className="link-text"
                                    primary={
                                        <Box className="center-align">
                                            Add Bank Account Details
                                            <NavigateNextIcon />
                                        </Box>
                                    }
                                />
                            </ListItem>
                        </List>
                    </Stack>
                    <Box className="account-details-container">
                        <Typography className="account-details-title">
                            Account Details
                        </Typography>

                        <Box sx={{ marginTop: 2 }}>
                            <FormProvider {...form}>
                                <Grid container spacing={2}>
                                    <Grid className="form-item" xs={6} item>
                                        <TextInput
                                            name="accountName"
                                            label="Bank Name"
                                            placeholder="Enter Bank Name"
                                        />
                                    </Grid>
                                    <Grid className="form-item" xs={6} item>
                                        <TextInput
                                            name="accountNumber"
                                            label="Bank Account Number"
                                            placeholder="Enter Bank Account Number"
                                        />
                                    </Grid>
                                    <Grid className="form-item" xs={6} item>
                                        <DropDown
                                            label="Account Type"
                                            name="accountType"
                                            options={[
                                                {
                                                    label: 'Savings Account',
                                                    value: 'Savings',
                                                },
                                                {
                                                    label: 'Current Account',
                                                    value: 'Current',
                                                },
                                            ]}
                                            placeholder="Account Type"
                                        />
                                    </Grid>
                                    <Grid className="form-item" xs={6} item>
                                        <TextInput
                                            name="ifscCode"
                                            label="IFSC Code"
                                            placeholder="Enter IFSC Code"
                                        />
                                    </Grid>
                                    <Grid className="form-item" xs={6} item>
                                        <FormControl>
                                            <FormLabel
                                                sx={{
                                                    color: theme.palette.common
                                                        .white,
                                                }}
                                            >
                                                Set as default bank?
                                            </FormLabel>
                                            <RadioGroup
                                                {...register('setDefault')}
                                                row
                                                className="radio-buttons"
                                            >
                                                <FormControlLabel
                                                    control={<Radio />}
                                                    label="Yes"
                                                    value="Yes"
                                                />
                                                <FormControlLabel
                                                    control={<Radio />}
                                                    label="No"
                                                    value="No"
                                                />
                                            </RadioGroup>
                                        </FormControl>
                                    </Grid>
                                    <Grid className="form-item" xs={6} item>
                                        <TextInput
                                            name="micr"
                                            label="MICR Code (optional)"
                                            placeholder="Enter MICR Code"
                                        />
                                    </Grid>
                                    <Grid className="form-item" xs={6} item>
                                        <FormLabel
                                            sx={{
                                                color: theme.palette.common
                                                    .white,
                                            }}
                                        >
                                            Preferred Communication Mode?
                                        </FormLabel>
                                        <RadioGroup
                                            defaultValue="mobile"
                                            aria-labelledby="Preferred Communication Mode"
                                            {...register(
                                                'preferredModeCommunication'
                                            )}
                                            className="preferredCommunication"
                                        >
                                            <FormControlLabel
                                                value="physical"
                                                control={<Radio />}
                                                label="Physical"
                                            />
                                            <Divider />
                                            <FormControlLabel
                                                value="email"
                                                control={<Radio />}
                                                label="Email"
                                            />
                                            <Divider />
                                            <FormControlLabel
                                                value="mobile"
                                                control={<Radio />}
                                                label="Mobile"
                                            />
                                        </RadioGroup>
                                    </Grid>
                                </Grid>
                                <Button
                                    className="verify-bank-btn"
                                    onClick={handleSubmit(onFormSubmit)}
                                >
                                    VERIFY BANK A/C
                                </Button>

                                <Stack className="bank-verification-container">
                                    <Stack className="bank-verified">
                                        <IconButton>
                                            <CheckCircleIcon />
                                        </IconButton>
                                        <Typography className="verified-text">
                                            Name at bank:{' '}
                                            <Typography className="bold">
                                                Rohan Vikram Sharma
                                            </Typography>
                                        </Typography>
                                    </Stack>
                                    <Button variant="outlined">
                                        RETRY VERIFCATION
                                    </Button>
                                </Stack>

                                <Divider />
                            </FormProvider>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </AddAgentBankAccountStyles>
    )
}

const AddAgentBankAccountStyles = styled(Box)(({ theme }) => ({
    '.kyc-title': {
        fontSize: '32px',
        lineHeight: 1,
        fontWeight: 900,
    },
    '.add-bank-container': {
        display: 'grid',
        gridTemplateColumns: '320px 1fr',
        marginTop: theme.spacing(3),
        gap: theme.spacing(2),
        '.bank-account-list': {
            flexDirection: 'column',
            gap: theme.spacing(2),
            '.bank-account-list-item': {
                borderRadius: theme.spacing(1.5),
                background: theme.palette.common.black,
                '& .main-text span': {
                    fontSize: '1em',
                    fontWeight: 800,
                },
                '& .link-text span': {
                    color: theme.palette.info.light,
                },
            },
        },
        '.account-details-container': {
            padding: theme.spacing(3),
            borderRadius: theme.spacing(1.5),
            background: theme.palette.common.black,
            '& .account-details-title': {
                fontSize: '20px',
                lineHeight: '30px',
                fontWeight: 700,
            },
            '.form-item': {
                marginTop: theme.spacing(1),
                paddingTop: 0,
            },
            '.form-item .MuiFormControl-root': {
                width: '100%',
            },
            '.form-item .MuiInputBase-root': {
                background: '#003A4A',
            },
            '.form-item label': {
                fontSize: '14px !important',
                fontWeight: 400,
                lineHeight: 1.5,
                marginBottom: theme.spacing(1),
            },
            '.form-item .radio-buttons': {
                gap: theme.spacing(2),
                '& label': {
                    background: '#003A4A',
                    marginLeft: 0,
                    marginRight: 0,
                    marginTop: 0,
                    padding: '4px 12px 4px 0',
                    flex: 1,
                    borderRadius: theme.spacing(1),
                },
            },
            '.form-item .preferredCommunication': {
                background: '#003A4A',
                padding: `0 ${theme.spacing(1)}`,
                borderRadius: theme.spacing(2),
                marginTop: theme.spacing(1),
            },
        },
    },
    '.center-align': {
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(1),
    },
    '.verify-bank-btn': {
        marginTop: theme.spacing(2.5),
    },
    '.bank-verification-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        '& .bank-verified': {
            flex: 1,
            padding: theme.spacing(1),
            flexDirection: 'row',
            borderRadius: theme.spacing(2),
            background: '#185A27',
            '& svg': {
                color: theme.palette.common.lightGreen,
            },
        },
    },
}))
