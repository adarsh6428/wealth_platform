import {
    AssuredWorkloadOutlined,
    Check,
    Close,
    LockOutlined,
    PhonelinkLockOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    DialogTitle,
    Divider,
    Fab,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { ButtonContainer, DarkPaper } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { useMFSetupFormContext } from 'src/providers/mutualFunds'

const appBenefits = [
    {
        label: 'Client’s banking details are not accessible to Wealth-Right’s agents.',
        icon: <AssuredWorkloadOutlined />,
    },
    {
        label: 'Banking details are encrypted and stored in secure environments.',
        icon: <LockOutlined />,
    },
    {
        label: 'Higher levels of security measures are already in place in this portion of the app to prevent data leaks.',
        icon: <PhonelinkLockOutlined />,
    },
]
interface IProps {
    isPending?: boolean
}

const AppBenefits = () => {
    const theme = useTheme()
    const [isAppBenefitsOpen, setIsAppBenefitsOpen] = useState(true)

    return (
        <AppBenefitsStyled
            PaperComponent={DarkPaper}
            open={isAppBenefitsOpen}
            fullScreen
        >
            <DialogTitle
                bgcolor={theme.palette.background.paper}
                component={Stack}
                direction="row"
                justifyContent="flex-end"
                padding="5px !important"
            >
                <IconButton onClick={() => setIsAppBenefitsOpen(false)}>
                    <Close />
                </IconButton>
            </DialogTitle>
            <Stack className="benefits-container">
                <Typography variant="h4" fontWeight={800}>
                    Secure Transactions on the Wealth-Right Mobile app.
                </Typography>
                <Stack direction="column" gap={2}>
                    {appBenefits.map((benefit, index) => (
                        <Stack key={benefit.label} direction="column" gap={2}>
                            <Box display="flex" gap={2}>
                                <IconButton>{benefit.icon}</IconButton>
                                <Typography variant="h6">
                                    {benefit.label}
                                </Typography>
                            </Box>
                            {index !== appBenefits.length - 1 && (
                                <Divider orientation="horizontal" />
                            )}
                        </Stack>
                    ))}
                </Stack>
            </Stack>
        </AppBenefitsStyled>
    )
}
export const MandateRegistrationSuccess: React.FC<IProps> = ({
    isPending = true,
}: IProps) => {
    const { mandateDetails, showMandateResult, setShowMandateResult } =
        useMFSetupFormContext()

    const { customerData } = useCustomerContext()
    const bank = customerData?.bankDetails?.find(
        (bank) =>
            bank.customerBankdetailsId === Number(mandateDetails?.bankAccount)
    )

    return (
        <SuccessContainerStyled
            PaperComponent={DarkPaper}
            open={showMandateResult}
            fullScreen
        >
            <Stack className="content-container">
                <AppBenefits />
                <Stack className="success-container">
                    <Fab
                        sx={{
                            height: 100,
                            width: 100,
                            backgroundColor: 'common.incomeLeft',
                        }}
                    >
                        {isPending ? (
                            <Box
                                component="img"
                                src="/assets/icons/rule_settings.svg"
                            />
                        ) : (
                            <Check fontSize="small" />
                        )}
                    </Fab>
                    <Typography
                        alignSelf="center"
                        width="80%"
                        variant="h4"
                        textAlign="center"
                    >
                        Mandate Registration{' '}
                        {isPending ? 'In Process' : ' Successful!'}
                    </Typography>
                    <Card className="details-card">
                        <Box className="detail">
                            <Typography variant="body2">
                                Mandate Name
                            </Typography>

                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {mandateDetails?.mandatename}
                            </Typography>
                        </Box>
                        <Divider />
                        <Box className="detail">
                            <Typography variant="body2">
                                Maximum Limit
                            </Typography>

                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {mandateDetails?.amount}
                            </Typography>
                        </Box>
                        <Divider />
                        {/* <Box className="detail">
                            <Typography variant="body2">Frequency</Typography>

                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {mandateDetails?.}
                            </Typography>
                        </Box>
                        <Divider /> */}
                        <Box className="detail">
                            <Typography variant="body2">Start Date</Typography>

                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {mandateDetails?.startdate?.toLocaleDateString()}
                            </Typography>
                        </Box>
                        <Divider />
                        <Box className="detail">
                            <Typography variant="body2">End Date</Typography>

                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {mandateDetails?.enddate?.toLocaleDateString()}
                            </Typography>
                        </Box>
                        <Divider />
                        <Box className="detail">
                            <Typography variant="body2">
                                Bank Account
                            </Typography>

                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                XXXXXXXX{bank?.bankAccountNo?.slice(-4)}
                            </Typography>
                        </Box>
                        <Divider />
                        <Box className="detail">
                            <Typography variant="body2">Created on</Typography>

                            <Typography
                                variant="overline"
                                textTransform="inherit"
                            >
                                {mandateDetails?.startdate?.toLocaleDateString()}
                            </Typography>
                        </Box>
                    </Card>
                </Stack>
            </Stack>
            {isPending && (
                <Typography pt={2} pb={5} variant="body2" textAlign="center">
                    This process usually takes around 2 to 3 working / business
                    days.
                </Typography>
            )}
            <ButtonContainer>
                <Button fullWidth variant="outlined" color="secondary">
                    {' '}
                    Save and Exit
                </Button>
                <Button
                    fullWidth
                    variant="contained"
                    onClick={() => setShowMandateResult(false)}
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </SuccessContainerStyled>
    )
}

const AppBenefitsStyled = styled(Dialog)(({ theme }) => ({
    '.benefits-container': {
        backgroundColor: theme.palette.background.paper,
        padding: theme.spacing(2),
        gap: theme.spacing(3),
    },
}))
const SuccessContainerStyled = styled(Dialog)(({ theme }) => ({
    height: '100%',
    '.content-container': {
        '.success-container': {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: theme.spacing(2),
            padding: theme.spacing(2),
            paddingTop: theme.spacing(7),
            '.details-card': {
                backgroundColor: theme.palette.background.paper,
                padding: theme.spacing(2),
                borderRadius: theme.spacing(2),
                width: '100%',
                gap: theme.spacing(1),
                display: 'grid',

                '.detail': {
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                },
            },
        },
    },
}))
