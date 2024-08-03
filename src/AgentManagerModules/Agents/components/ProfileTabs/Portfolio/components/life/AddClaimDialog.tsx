import { Close } from '@mui/icons-material'
import {
    Avatar,
    Box,
    Button,
    Container,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { PhoneInput, TextInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { PortfolioItem } from '.'
import { useAddClaimForm } from '../../hooks'

interface IPortfolioDetailsDrawerProps {
    showClaimDialog: boolean
    handleShowClaimDialog: () => void
    portfolioInfo: PortfolioItem
}

export const AddClaimDialog: React.FC<IPortfolioDetailsDrawerProps> = ({
    showClaimDialog,
    handleShowClaimDialog,
    portfolioInfo,
}) => {
    const theme = useTheme()
    const { claimForm, onClaimFormSubmit } = useAddClaimForm()
    const { isMobile } = useViewPort()
    return (
        <Dialog
            fullScreen
            open={showClaimDialog}
            onClose={handleShowClaimDialog}
            PaperProps={{
                style: {
                    width: '100%',
                    background: theme.palette.common.black,
                },
            }}
        >
            <AddClaimDialogStyles>
                <Container>
                    <Stack className="content-between mtb">
                        <Typography variant="h6">Add New Claim</Typography>
                        <IconButton
                            onClick={handleShowClaimDialog}
                            aria-label="Close button"
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </Container>
                <Divider />
                <FormProvider {...claimForm}>
                    <Container>
                        <Box
                            className="add-claims-container"
                            sx={{
                                gridTemplateColumns: isMobile
                                    ? undefined
                                    : '1fr 350px',
                            }}
                        >
                            <Box className="details-container">
                                <Box className="details-box">
                                    <Typography
                                        variant="subtitle1"
                                        className="details-title"
                                    >
                                        Claim Details
                                    </Typography>
                                    <Stack>
                                        <TextInput
                                            label="Cause of death (optional)"
                                            name="causeOfDeath"
                                            placeholder="Enter Cause of Death"
                                            className="claim-input"
                                        />
                                    </Stack>
                                    <Stack
                                        flexDirection={
                                            isMobile ? 'column' : 'row'
                                        }
                                        gap={2}
                                        mt={2}
                                    >
                                        <TextInput
                                            label="Name of nominee / beneficiary"
                                            name="nameOfNominee"
                                            placeholder="Enter Name of nominee / beneficiary"
                                            className="claim-input"
                                        />
                                        <TextInput
                                            label="Relationship with insured"
                                            name="relationshipWithInsured"
                                            placeholder="Enter Relationship with insured"
                                            className="claim-input"
                                        />
                                        <PhoneInput
                                            label="Phone number of nominee"
                                            name="phoneNumberNominee"
                                            placeholder="Enter Phone number of nomineee"
                                            className="claim-input"
                                            numericOnly
                                            maxLength={10}
                                        />
                                    </Stack>
                                    <Typography
                                        className="details-title"
                                        variant="subtitle1"
                                        mt={2}
                                    >
                                        Required Documents
                                    </Typography>
                                    <Stack className="content-between doc-upload-container mtb">
                                        <Stack>
                                            <Typography variant="h6">
                                                Original or certified copy of
                                                the death certificate
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                className="doc-name"
                                            >
                                                IMG2592424.jpeg
                                            </Typography>
                                        </Stack>
                                        <Button
                                            className="doc-upload-btn"
                                            variant="text"
                                            disableRipple
                                        >
                                            View
                                        </Button>
                                    </Stack>
                                    <Stack className="content-between doc-upload-container mtb">
                                        <Stack>
                                            <Typography variant="h6">
                                                Hospital records
                                            </Typography>
                                        </Stack>
                                        <Button
                                            className="doc-upload-btn"
                                            variant="text"
                                            disableRipple
                                        >
                                            Upload
                                        </Button>
                                    </Stack>
                                    <Stack className="content-between doc-upload-container mtb">
                                        <Stack>
                                            <Typography variant="h6">
                                                Post-mortem report (optional)
                                            </Typography>
                                        </Stack>
                                        <Button
                                            className="doc-upload-btn"
                                            variant="text"
                                            disableRipple
                                        >
                                            Upload
                                        </Button>
                                    </Stack>
                                </Box>
                                <Box className="submit-btn-container">
                                    <Button
                                        variant="contained"
                                        onClick={onClaimFormSubmit}
                                    >
                                        SUBMIT CLAIM
                                    </Button>
                                </Box>
                            </Box>
                            <Box className="client-details-container">
                                <Stack className="name-container">
                                    <Avatar src="https://picsum.photos/50/50" />
                                    <Stack>
                                        <Typography variant="body1">
                                            Ajay Sahu
                                        </Typography>
                                        <Typography variant="body1">
                                            #419940
                                        </Typography>
                                    </Stack>
                                </Stack>
                                <Divider className="divider" />
                                <Typography variant="body1">
                                    Premium Details
                                </Typography>
                                <Stack className="content-between mtb">
                                    <Typography variant="body1">
                                        Premium
                                    </Typography>
                                    <Typography variant="body1">
                                        {`₹${portfolioInfo?.amounts.premiumDetails.premiumAmount.toLocaleString(
                                            'en-IN'
                                        )}`}
                                    </Typography>
                                </Stack>
                                <Stack className="content-between mtb">
                                    <Typography variant="body1">
                                        Frequency
                                    </Typography>
                                    <Typography variant="body1">
                                        {
                                            portfolioInfo?.amounts
                                                .premiumDetails.frequency
                                        }
                                    </Typography>
                                </Stack>
                                <Stack className="content-between mtb">
                                    <Typography variant="body1">
                                        Paid to Date
                                    </Typography>
                                    <Typography variant="body1">
                                        {
                                            portfolioInfo?.amounts
                                                .premiumDetails.paidDate
                                        }
                                    </Typography>
                                </Stack>
                                <Divider className="divider" />
                                <Typography variant="body1">
                                    Premium Details
                                </Typography>
                                <Stack className="content-between mtb">
                                    <Typography variant="body1">
                                        Premium
                                    </Typography>
                                    <Typography variant="body1">
                                        {`₹${portfolioInfo?.amounts.premiumDetails.premiumAmount.toLocaleString(
                                            'en-IN'
                                        )}`}
                                    </Typography>
                                </Stack>
                                <Stack className="content-between mtb">
                                    <Typography variant="body1">
                                        Frequency
                                    </Typography>
                                    <Typography variant="body1">
                                        {
                                            portfolioInfo?.amounts
                                                .premiumDetails.frequency
                                        }
                                    </Typography>
                                </Stack>
                            </Box>
                        </Box>
                    </Container>
                </FormProvider>
            </AddClaimDialogStyles>
        </Dialog>
    )
}

const AddClaimDialogStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        '&.mtb': {
            marginTop: theme.spacing(1),
            marginBottom: theme.spacing(1),
        },
        '&.doc-upload-container': {
            background: theme.palette.common.darkBlue,
            padding: theme.spacing(1.5),
            borderRadius: theme.spacing(1),
            '& .doc-title': {
                fontSize: '18px',
                fontWeight: 600,
            },
            '& .doc-name': {
                opacity: 0.5,
            },
            '& .doc-upload-btn': {
                padding: 0,
            },
        },
    },
    '.dialog-title': {
        fontSize: '18px',
        fontWeight: 700,
    },
    '.divider': {
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    '.add-claims-container': {
        display: 'grid',
        // gridTemplateColumns: '1fr 350px',
        gap: theme.spacing(3),
        '& .details-container': {
            display: 'flex',
            flexDirection: 'column',
            minHeight: 'calc(100vh - 58px)',
            '& .details-box': {
                flex: 1,
                padding: theme.spacing(3.5),
                background: theme.palette.background.default,
            },
            '.details-title': {
                fontWeight: 700,
            },
            '& label': {
                lineHeight: 2,
                fontSize: '13px !important',
            },
            '& .claim-input': {
                background: theme.palette.background.paper,
            },
            '& .submit-btn-container': {
                padding: theme.spacing(2),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                background: theme.palette.primary.dark,
            },
        },
    },
    '.client-details-container': {
        marginTop: theme.spacing(2),
    },
}))
