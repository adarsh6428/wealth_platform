import { ArrowBack } from '@mui/icons-material'
import {
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogTitle,
    FormControlLabel,
    IconButton,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { DarkPaper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { EAddClientSteps, useAddClientContext } from 'src/providers'

export const Declaration = () => {
    const {
        setActiveStep,
        isDeclarationsOpen,
        setIsDeclarationsOpen,
        clientData,
        addClientSuccess,
    } = useAddClientContext()
    const [isDeclarationAccepted, setIsDeclarationAccepted] = useState(false)
    const theme = useTheme()
    const { isMobile } = useViewPort()
    return (
        <Dialog
            open={isDeclarationsOpen}
            PaperComponent={DarkPaper}
            PaperProps={{
                sx: {
                    maxHeight: '100%',
                    height: '100%',
                    m: 0,
                },
            }}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
        >
            <DialogTitle
                component={Stack}
                direction="row"
                alignItems="center"
                // gap={2}
                // position="sticky"
                // top={0}
                zIndex={100}
                p="15px !important"
            >
                <IconButton onClick={() => setIsDeclarationsOpen(false)}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h6">Terms And Conditions</Typography>
            </DialogTitle>
            <DeclarationStyled>
                <Box>
                    <Typography variant="h5">
                        Kindly ask your client to read through and accept the
                        T&C.
                    </Typography>
                    <Typography variant="body2" mt={3}>
                        {' '}
                        I, {clientData?.fullName}, hereby declare and authorize
                        [Agent&apos;s Name/Company], hereinafter referred to as
                        the &quot;Agent,&quot; to collect and process my
                        personal data for the purpose of suggesting products and
                        selling them to me. By providing this authorization, I
                        acknowledge and agree to the following terms and
                        conditions: Consent to Data Collection: I grant the
                        Agent permission to collect, store, and process my
                        personal data, including but not limited to my name,
                        contact information, purchase history, browsing
                        behavior, and any other relevant information required
                        for the purpose of product recommendations. Purpose of
                        Data Usage: I understand and acknowledge that the Agent
                        will utilize my personal data to suggest products
                        tailored to my preferences, interests, and needs. These
                        recommendations may be based on my past purchases,
                        browsing history, demographic information, and other
                        relevant factors. Data Processing and Analysis: The
                        Agent is authorized to analyze my personal data using
                        algorithms, artificial intelligence, and machine
                        learning techniques to generate personalized product
                        recommendations. This analysis may involve identifying
                        patterns, preferences, and
                    </Typography>
                </Box>
            </DeclarationStyled>
            <CustomButtonContainerStyled>
                <Box>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={isDeclarationAccepted}
                                onChange={() =>
                                    setIsDeclarationAccepted((prev) => !prev)
                                }
                            />
                        }
                        label={
                            <Typography
                                lineHeight="24px !important"
                                variant="h6"
                                fontWeight={400}
                                textTransform="inherit"
                            >
                                I confirm that I have read these T&C, and I
                                accept these.
                            </Typography>
                        }
                    />
                </Box>
                <Box className="buttons">
                    <Button
                        disabled={!isDeclarationAccepted}
                        onClick={() => {
                            setActiveStep(EAddClientSteps.userCreated)
                            setIsDeclarationsOpen(false)
                            addClientSuccess?.callback?.(clientData)
                        }}
                        variant="contained"
                        color="info"
                        sx={{
                            '&.Mui-disabled': {
                                background: theme.palette.grey[100],
                            },
                        }}
                        fullWidth
                    >
                        Next Step
                    </Button>
                </Box>
            </CustomButtonContainerStyled>
        </Dialog>
    )
}

const CustomButtonContainerStyled = styled(Box)(({ theme }) => ({
    marginTop: 'auto',
    padding: theme.spacing(2),
    bottom: 0,
    left: 0,
    position: 'sticky',
    backgroundColor: theme.palette.common.black,
    width: '100%',
    gap: theme.spacing(2),
    display: 'flex',
    flexDirection: 'column',
    '.buttons': {
        display: 'flex',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        '>button': {
            flex: 1,
            [theme.breakpoints.up('md')]: {
                flex: 'none',
            },
        },
    },
}))

const DeclarationStyled = styled(Stack)(({ theme }) => ({
    padding: theme.spacing(3),
    position: 'relative',
}))
