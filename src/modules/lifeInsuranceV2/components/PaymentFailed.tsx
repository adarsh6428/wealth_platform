import { Cancel } from '@mui/icons-material'
import { Box, Button, Container, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'

export function PaymentFailed() {
    const navigate = useNavigate()
    const { customerId, policyId, quotationId } = useParams()
    return (
        <Container sx={{ height: '100%', padding: 0, margin: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Proposal Form',
                        subtitle: '#XXXXXXX-xxx | Rohan Sharma',
                    },
                }}
                disableBack
                centerAligned
            />
            <Box sx={{ padding: 2 }}>
                <Box
                    display="flex"
                    flexDirection="column"
                    alignContent="center"
                    alignItems="center"
                    justifyContent="center"
                    sx={{ height: '100%', textAlign: 'center', padding: 5 }}
                >
                    <Box>
                        <Cancel sx={{ fontSize: 150, color: 'red' }} />
                    </Box>
                    <Typography
                        fontSize={30}
                        fontWeight="fontWeightBold"
                        mb={2}
                    >
                        Submission Failed
                    </Typography>
                    <Typography>
                        Network connectivity issues were encountered during the
                        submisison process
                    </Typography>
                    <Typography mt={2} fontWeight="fontWeightBold">
                        PLease check your internet connection and try again
                        later.
                    </Typography>
                    <Button
                        // fullWidth
                        sx={{
                            marginTop: 5,
                            minWidth: '280px !important',
                            width: '100%',
                        }}
                        variant="contained"
                        onClick={() =>
                            navigate(
                                `/${customerId}/life-insurance/policies/${policyId}/pay-premium/${quotationId}`
                            )
                        }
                    >
                        RETRY
                    </Button>
                </Box>
            </Box>
        </Container>
    )
}
