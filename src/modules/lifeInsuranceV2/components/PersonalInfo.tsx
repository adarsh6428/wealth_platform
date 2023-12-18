import { yupResolver } from '@hookform/resolvers/yup'
import {
    BorderColorOutlined,
    CheckBox,
    Delete,
    KeyboardArrowDown,
    PendingActionsOutlined,
    TuneOutlined,
    WarningAmberOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Collapse,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    FormControlLabel,
    FormLabel,
    Grid,
    List,
    ListItemButton,
    Radio,
    RadioGroup,
    Stack,
    Switch,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { InfoFooter, TextInput } from 'src/components'
import {
    ELifeInsuranceSteps,
    useCountryContext,
    useLifeInsuranceContext,
} from 'src/providers'
import { personalDetailsSchema } from 'src/utilities/validation/LifeInsuranceV2Details.resolver'
import { relationshipWithYou } from '../constants'

export function PersonalInfo() {
    const theme = useTheme()
    const [open, setOpen] = useState('insuredDetails')
    const [openNomineeShare, setOpenNomineeShare] = useState(false)
    const form = useForm({
        resolver: yupResolver(personalDetailsSchema),
        defaultValues: {
            insurerDetails: {
                name: '',
                relationshipWithYou: '',
                relationName: '',
                motherName: '',
                maritalStatus: '',
            },
            nomineeDetails: {
                name: '',
                phone: '',
                email: '',
                dob: '',
                gender: '',
            },
        },
    })

    const handleOpenNomineeShare = () => {
        setOpenNomineeShare(!openNomineeShare)
    }
    const { symbol } = useCountryContext()

    const { setActiveStep } = useLifeInsuranceContext()

    return (
        <Stack>
            <Stack px={2} pb={1}>
                <Box fontSize={20} fontWeight={900} py={2}>
                    Personal Information
                </Box>
                <Box fontSize={13}>
                    You will need to fill in information about the risk you are
                    insuring e.g. the rebuild cost of your house or...
                </Box>
                <Box
                    display="flex"
                    alignContent="center"
                    alignItems="center"
                    px={2}
                    mt={1}
                    fontSize={13}
                    sx={{
                        backgroundColor: theme.palette.background.paper,
                        borderRadius: 5,
                    }}
                >
                    <Box flexGrow={1}>HIDE OPTIONAL FIELDS</Box>
                    <Box flexShrink={1} p={1}>
                        <Switch />
                    </Box>
                </Box>
                <FormProvider {...form}>
                    <List>
                        <Box
                            sx={{
                                backgroundColor: theme.palette.background.paper,
                                borderRadius: 3,
                                padding: 1,
                                paddingX: 2,
                                marginTop: 2,
                            }}
                        >
                            <ListItemButton
                                onClick={() => setOpen('insuredDetails')}
                                sx={{ padding: 0, margin: 0 }}
                            >
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    sx={{
                                        width: '100%',
                                        padding: 0,
                                        margin: 0,
                                    }}
                                >
                                    <Box
                                        flexShrink={1}
                                        sx={{
                                            padding: 1,
                                            paddingTop: 2,
                                        }}
                                    >
                                        <CheckBox sx={{ color: 'green' }} />
                                    </Box>
                                    <Box flexGrow={1}>Insurer Details</Box>
                                    {open !== 'insuredDetails' && (
                                        <Box flexShrink={1}>
                                            <KeyboardArrowDown />
                                        </Box>
                                    )}
                                </Box>
                            </ListItemButton>
                            <Collapse
                                timeout="auto"
                                in={open === 'insuredDetails'}
                            >
                                <FormControl sx={{ marginY: 1, width: '100%' }}>
                                    <FormLabel
                                        sx={{ color: 'white', paddingY: 1 }}
                                    >
                                        Name
                                    </FormLabel>
                                    <TextInput
                                        {...form.register(
                                            `insurerDetails.name`
                                        )}
                                        variant="dark"
                                        placeholder="Enter Name"
                                        name="insurerDetails.name"
                                        fullWidth
                                        sx={{
                                            backgroundColor: 'black',
                                            width: '100%',
                                        }}
                                    />
                                </FormControl>

                                <FormControl sx={{ marginY: 1 }}>
                                    <FormLabel
                                        sx={{ color: 'white', marginY: 1 }}
                                    >
                                        Relationship With You
                                    </FormLabel>
                                    <RadioGroup
                                        {...form.register(
                                            `insurerDetails.relationshipWithYou`
                                        )}
                                        name="insurerDetails.relationshipWithYou"
                                    >
                                        <Box
                                            sx={{
                                                backgroundColor: 'black',
                                                borderRadius: 3,
                                                padding: 1,
                                            }}
                                        >
                                            <Grid container spacing={2}>
                                                {relationshipWithYou.map(
                                                    (rel, index) => (
                                                        <Grid
                                                            key={rel}
                                                            item
                                                            xs={6}
                                                        >
                                                            <Box
                                                                sx={{
                                                                    borderBottom:
                                                                        relationshipWithYou.length -
                                                                            1 ===
                                                                        index
                                                                            ? 0
                                                                            : 1,
                                                                    marginX: 1,
                                                                }}
                                                            >
                                                                <FormControlLabel
                                                                    control={
                                                                        <Radio />
                                                                    }
                                                                    value={rel}
                                                                    label={rel}
                                                                />
                                                            </Box>
                                                        </Grid>
                                                    )
                                                )}
                                            </Grid>
                                        </Box>
                                    </RadioGroup>
                                </FormControl>

                                <FormControl
                                    sx={{
                                        marginY: 1,
                                        width: '100%',
                                        marginBottom: 2,
                                    }}
                                >
                                    <FormLabel
                                        sx={{ color: 'white', marginY: 1 }}
                                    >
                                        Marital Status
                                    </FormLabel>
                                    <RadioGroup
                                        {...form.register(
                                            `insurerDetails.maritalStatus`
                                        )}
                                        name="insurerDetails.maritalStatus"
                                    >
                                        <Box
                                            sx={{
                                                backgroundColor: 'black',
                                                borderRadius: 3,
                                                padding: 1,
                                                width: '100%',
                                            }}
                                        >
                                            <Grid container spacing={2}>
                                                <Grid item xs={6}>
                                                    <FormControlLabel
                                                        control={<Radio />}
                                                        value="Married"
                                                        label="Married"
                                                    />
                                                </Grid>
                                                <Grid item xs={6}>
                                                    <FormControlLabel
                                                        control={<Radio />}
                                                        value="Unmarried"
                                                        label="Unmarried"
                                                    />
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </RadioGroup>
                                </FormControl>
                                <Button variant="contained" fullWidth>
                                    Save
                                </Button>
                            </Collapse>
                        </Box>

                        <Box
                            sx={{
                                backgroundColor: theme.palette.background.paper,
                                borderRadius: 3,
                                padding: 1,
                                paddingX: 2,
                                marginTop: 2,
                            }}
                        >
                            <ListItemButton
                                onClick={() => setOpen('nomineeDetails')}
                                sx={{ padding: 0, margin: 0 }}
                            >
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    sx={{
                                        width: '100%',
                                        padding: 0,
                                        margin: 0,
                                    }}
                                >
                                    <Box
                                        flexShrink={1}
                                        sx={{
                                            padding: 1,
                                            paddingTop: 2,
                                        }}
                                    >
                                        <PendingActionsOutlined />
                                    </Box>
                                    <Box flexGrow={1}>Insurer Details</Box>
                                    {open !== 'nomineeDetails' && (
                                        <Box flexShrink={1}>
                                            <KeyboardArrowDown />
                                        </Box>
                                    )}
                                </Box>
                            </ListItemButton>
                            <Collapse
                                timeout="auto"
                                in={open === 'nomineeDetails'}
                            >
                                <FormControl sx={{ marginY: 1, width: '100%' }}>
                                    <FormLabel
                                        sx={{ color: 'white', paddingY: 1 }}
                                    >
                                        Name
                                    </FormLabel>
                                    <TextInput
                                        {...form.register(
                                            `nomineeDetails.name`
                                        )}
                                        variant="dark"
                                        placeholder="Enter Name"
                                        name="nomineeDetails.name"
                                        fullWidth
                                        sx={{
                                            backgroundColor: 'black',
                                            width: '100%',
                                        }}
                                    />
                                </FormControl>

                                <FormControl sx={{ marginY: 1, width: '100%' }}>
                                    <FormLabel
                                        sx={{ color: 'white', paddingY: 1 }}
                                    >
                                        Phone
                                    </FormLabel>
                                    <TextInput
                                        {...form.register(
                                            `nomineeDetails.phone`
                                        )}
                                        variant="dark"
                                        placeholder="Enter Phone"
                                        name="nomineeDetails.phone"
                                        fullWidth
                                        sx={{
                                            backgroundColor: 'black',
                                            width: '100%',
                                        }}
                                    />
                                </FormControl>

                                <FormControl sx={{ marginY: 1, width: '100%' }}>
                                    <FormLabel
                                        sx={{ color: 'white', paddingY: 1 }}
                                    >
                                        Email
                                    </FormLabel>
                                    <TextInput
                                        {...form.register(
                                            `nomineeDetails.email`
                                        )}
                                        variant="dark"
                                        placeholder="Enter Email"
                                        name="nomineeDetails.email"
                                        fullWidth
                                        sx={{
                                            backgroundColor: 'black',
                                            width: '100%',
                                        }}
                                    />
                                </FormControl>

                                <FormControl sx={{ marginY: 1, width: '100%' }}>
                                    <FormLabel
                                        sx={{ color: 'white', paddingY: 1 }}
                                    >
                                        Date of Birth
                                    </FormLabel>
                                    <TextInput
                                        {...form.register(`nomineeDetails.dob`)}
                                        variant="dark"
                                        placeholder="Enter Date of Birth"
                                        name="nomineeDetails.dob"
                                        fullWidth
                                        sx={{
                                            backgroundColor: 'black',
                                            width: '100%',
                                        }}
                                    />
                                </FormControl>

                                <FormControl
                                    sx={{
                                        marginY: 1,
                                        width: '100%',
                                        marginBottom: 2,
                                    }}
                                >
                                    <FormLabel
                                        sx={{ color: 'white', marginY: 1 }}
                                    >
                                        Gender
                                    </FormLabel>
                                    <RadioGroup
                                        {...form.register(
                                            `nomineeDetails.gender`
                                        )}
                                        name="nomineeDetails.gender"
                                    >
                                        <Box
                                            sx={{
                                                backgroundColor: 'black',
                                                borderRadius: 3,
                                                padding: 1,
                                                width: '100%',
                                            }}
                                        >
                                            <Grid container spacing={2}>
                                                <Grid item xs={12}>
                                                    <FormControlLabel
                                                        control={<Radio />}
                                                        value="Male"
                                                        label="Male"
                                                    />
                                                </Grid>
                                                <Grid item xs={12}>
                                                    <Box
                                                        sx={{
                                                            borderTop: 1,
                                                            borderBottom: 1,
                                                            paddingY: 1,
                                                        }}
                                                    >
                                                        <FormControlLabel
                                                            control={<Radio />}
                                                            value="Female"
                                                            label="Female"
                                                        />
                                                    </Box>
                                                </Grid>
                                                <Grid item xs={12}>
                                                    <FormControlLabel
                                                        control={<Radio />}
                                                        value="Other"
                                                        label="Other"
                                                    />
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    </RadioGroup>
                                </FormControl>
                                <Button variant="contained" fullWidth>
                                    Save
                                </Button>
                                <Stack
                                    spacing={1}
                                    divider={<Divider />}
                                    sx={{
                                        padding: 1,
                                    }}
                                >
                                    <Stack spacing={1.5}>
                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            alignContent="center"
                                        >
                                            <Box flexGrow={1}>
                                                <Box fontWeight="fontWeightBold">
                                                    Vikram Sharma
                                                </Box>
                                                <Box fontSize={13}>
                                                    Brother in Law
                                                </Box>
                                            </Box>
                                            <Box flexShrink={1} p={1}>
                                                <BorderColorOutlined
                                                    onClick={
                                                        handleOpenNomineeShare
                                                    }
                                                />
                                            </Box>
                                            <Box flexShrink={1} p={1}>
                                                <Delete />
                                            </Box>
                                        </Box>
                                        <Box
                                            display="flex"
                                            alignContent="center"
                                            alignItems="center"
                                        >
                                            <Box flexGrow={1}>
                                                <Box
                                                    sx={{
                                                        backgroundColor:
                                                            theme.palette
                                                                .background
                                                                .default,
                                                        padding: 1,
                                                        borderRadius: 5,
                                                        width: '40%',
                                                        fontSize: 13,
                                                        textAlign: 'center',
                                                    }}
                                                >
                                                    60% Share
                                                </Box>
                                            </Box>
                                            <Box flexShrink={1}>
                                                <TuneOutlined />
                                            </Box>
                                        </Box>
                                        <Box>
                                            <Box>Male, 26M(01st Jul, 1992)</Box>
                                            <Box py={0.5}>
                                                vikram.sharma@gmail.com
                                            </Box>
                                            <Box>+91 91313 00100</Box>
                                        </Box>
                                        <Box>
                                            <Box fontWeight="fontWeightBold">
                                                Akash Sharma
                                            </Box>
                                            <Box fontSize={13}>
                                                Vikram`&apos;`s Appointee
                                            </Box>
                                        </Box>
                                        <Box>
                                            <Box>
                                                Father, 58M(03rd Aug, 1976)
                                            </Box>
                                            <Box>+91 91313 00100</Box>
                                        </Box>
                                    </Stack>
                                    <Stack spacing={1.5}>
                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            alignContent="center"
                                        >
                                            <Box flexGrow={1}>
                                                <Box fontWeight="fontWeightBold">
                                                    Vikram Sharma
                                                </Box>
                                                <Box fontSize={13}>
                                                    Brother in Law
                                                </Box>
                                            </Box>
                                            <Box flexShrink={1} p={1}>
                                                <BorderColorOutlined
                                                    onClick={
                                                        handleOpenNomineeShare
                                                    }
                                                />
                                            </Box>
                                            <Box flexShrink={1} p={1}>
                                                <Delete />
                                            </Box>
                                        </Box>
                                        <Box
                                            display="flex"
                                            alignContent="center"
                                            alignItems="center"
                                        >
                                            <Box flexGrow={1}>
                                                <Box
                                                    sx={{
                                                        backgroundColor:
                                                            theme.palette
                                                                .background
                                                                .default,
                                                        padding: 1,
                                                        borderRadius: 5,
                                                        width: '40%',
                                                        fontSize: 13,
                                                        textAlign: 'center',
                                                    }}
                                                >
                                                    60% Share
                                                </Box>
                                            </Box>
                                            <Box flexShrink={1}>
                                                <TuneOutlined />
                                            </Box>
                                        </Box>
                                        <Box>
                                            <Box>Male, 26M(01st Jul, 1992)</Box>
                                            <Box py={0.5}>
                                                vikram.sharma@gmail.com
                                            </Box>
                                            <Box>+91 91313 00100</Box>
                                        </Box>
                                        <Box>
                                            <Box fontWeight="fontWeightBold">
                                                Akash Sharma
                                            </Box>
                                            <Box fontSize={13}>
                                                Vikram`&apos;`s Appointee
                                            </Box>
                                        </Box>
                                        <Box>
                                            <Box>
                                                Father, 58M(03rd Aug, 1976)
                                            </Box>
                                            <Box>+91 91313 00100</Box>
                                        </Box>
                                    </Stack>
                                </Stack>
                            </Collapse>
                        </Box>
                    </List>

                    <Dialog
                        open={openNomineeShare}
                        fullWidth
                        maxWidth="xs"
                        onClose={handleOpenNomineeShare}
                        sx={{
                            borderRadius: 3,
                        }}
                    >
                        <DialogTitle>Edit Nominee Share</DialogTitle>
                        <DialogContent>
                            <Box>
                                <FormControl sx={{ marginY: 1, width: '100%' }}>
                                    <FormLabel
                                        sx={{ color: 'white', paddingY: 1 }}
                                    >
                                        Vikram Sharma
                                    </FormLabel>
                                    <TextInput
                                        {...form.register(
                                            `nomineeDetails.share`
                                        )}
                                        variant="dark"
                                        placeholder="Enter Share"
                                        name="nomineeDetails.share"
                                        fullWidth
                                        sx={{
                                            backgroundColor: 'black',
                                            width: '100%',
                                        }}
                                    />
                                </FormControl>
                                <FormControl sx={{ marginY: 1, width: '100%' }}>
                                    <FormLabel
                                        sx={{ color: 'white', paddingY: 1 }}
                                    >
                                        Vijay Singh
                                    </FormLabel>
                                    <TextInput
                                        {...form.register(
                                            `nomineeDetails.share`
                                        )}
                                        variant="dark"
                                        placeholder="Enter Share"
                                        name="nomineeDetails.share"
                                        fullWidth
                                        sx={{
                                            backgroundColor: 'black',
                                            width: '100%',
                                        }}
                                    />
                                </FormControl>
                            </Box>
                            <Box
                                display="flex"
                                alignContent="center"
                                alignItems="center"
                            >
                                <Box flexGrow={1}>Total</Box>
                                <Box flexShrink={1} sx={{ textAlign: 'right' }}>
                                    <Box
                                        fontWeight="fontWeightBold"
                                        fontSize={20}
                                        alignItems="center"
                                        alignContent="center"
                                    >
                                        0%{' '}
                                        <WarningAmberOutlined
                                            sx={{ color: 'red', paddingTop: 1 }}
                                        />
                                    </Box>
                                    <Box fontSize={13}>
                                        Ensure total to be 100%
                                    </Box>
                                </Box>
                            </Box>
                        </DialogContent>
                        <DialogActions>
                            <Button
                                onClick={handleOpenNomineeShare}
                                fullWidth
                                variant="text"
                            >
                                Cancel
                            </Button>
                            <Button onClick={handleOpenNomineeShare} fullWidth>
                                Save
                            </Button>
                        </DialogActions>
                    </Dialog>
                </FormProvider>
            </Stack>
            <InfoFooter
                title={`${symbol + (6504).toLocaleString()} /M`}
                unitText="(inc. taxes)"
                subtitle="Payable Premium"
                onClick={() => setActiveStep(ELifeInsuranceSteps.healthInfo)}
            />
        </Stack>
    )
}
