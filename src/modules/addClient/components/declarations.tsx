import {
    Box,
    Button,
    FormControlLabel,
    Stack,
    Typography,
    styled,
    Checkbox,
} from '@mui/material'

export const Declaration = () => (
    <DeclarationStyled>
        <Box>
            <Typography variant="h5">
                Kindly ask your client to read through and accept the T&C.
            </Typography>
            <Typography variant="body2" mt={3}>
                {' '}
                I, [Client&apos;s Name], hereby declare and authorize
                [Agent&apos;s Name/Company], hereinafter referred to as the
                &quot;Agent,&quot; to collect and process my personal data for
                the purpose of suggesting products and selling them to me. By
                providing this authorization, I acknowledge and agree to the
                following terms and conditions: Consent to Data Collection: I
                grant the Agent permission to collect, store, and process my
                personal data, including but not limited to my name, contact
                information, purchase history, browsing behavior, and any other
                relevant information required for the purpose of product
                recommendations. Purpose of Data Usage: I understand and
                acknowledge that the Agent will utilize my personal data to
                suggest products tailored to my preferences, interests, and
                needs. These recommendations may be based on my past purchases,
                browsing history, demographic information, and other relevant
                factors. Data Processing and Analysis: The Agent is authorized
                to analyze my personal data using algorithms, artificial
                intelligence, and machine learning techniques to generate
                personalized product recommendations. This analysis may involve
                identifying patterns, preferences, and
            </Typography>
        </Box>
        <Box className="button-container">
            <Box className="checkbox-container">
                <FormControlLabel
                    control={<Checkbox />}
                    label={
                        <Typography
                            lineHeight="24px !important"
                            variant="h6"
                            fontWeight={400}
                            textTransform="inherit"
                        >
                            I confirm that I have read these T&C, and I accept
                            these.
                        </Typography>
                    }
                />
            </Box>
            <Box className="buttons">
                <Button variant="outlined" color="info">
                    {' '}
                    Save and Exit
                </Button>
                <Button variant="contained" color="secondary">
                    Next Step
                </Button>
            </Box>
        </Box>
    </DeclarationStyled>
)

const DeclarationStyled = styled(Stack)(({ theme }) => ({
    padding: theme.spacing(3),
    '.button-container': {
        marginTop: 'auto',
        padding: theme.spacing(2),
        bottom: 0,
        left: 0,
        backgroundColor: theme.palette.background.default,
        width: '100%',
        gap: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        '.buttons': {
            display: 'flex',
            justifyContent: 'space-between',
        },
    },
}))
