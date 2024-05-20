import { NavigateNextOutlined } from '@mui/icons-material'
import { Box, Button, Divider, Grid, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { AgentDocumentStyles } from '../..'

export const ProfileBankDetails = () => {
    const [activeDocNumber, setActiveDocNumber] = useState<number>(0)
    const { isMobile } = useViewPort()
    const handleShowCertificate = (value: number) => {
        setActiveDocNumber(value)
    }

    const { agentDetailAPI } = useAgentBoardingContext()

    const getCommunicationMode = (mode: string) => {
        let preferred = ''
        if (mode === 'P') {
            preferred = 'Physical'
        } else if (mode === 'E') {
            preferred = 'Email'
        } else if (mode === 'M') {
            preferred = 'Mobile'
        }

        return preferred
    }

    return (
        <AgentDocumentStyles>
            <Box className="document-container">
                <Stack className="certificate-list">
                    {agentDetailAPI?.userBankdetails.map((item, index) => (
                        <Stack
                            key={item.bankdetailsId}
                            className={`document-list-item ${
                                activeDocNumber === index ? 'active' : ''
                            }`}
                        >
                            <Typography variant="h6">
                                {item.bankname}
                            </Typography>
                            <Divider flexItem />
                            <Button
                                variant="text"
                                className="document-list-btn"
                                disableRipple
                                onClick={() => handleShowCertificate(index)}
                            >
                                View / Edit
                                <NavigateNextOutlined />
                            </Button>
                        </Stack>
                    ))}
                </Stack>

                {agentDetailAPI?.userBankdetails.map(
                    (item, index) =>
                        index === activeDocNumber && (
                            <Stack
                                key={item.bankdetailsId}
                                className="image-container"
                                sx={{
                                    mb: isMobile ? 5 : 'inherit',
                                }}
                            >
                                <Typography variant="h6">
                                    Account Details
                                </Typography>

                                <Grid
                                    container
                                    spacing={3}
                                    sx={{ marginTop: 1 }}
                                >
                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Account Holder Name
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            className="details-info"
                                        >
                                            {item.accHoldername}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Bank Account Number
                                        </Typography>
                                        <Typography variant="body1">
                                            {item.bankaccountno}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Account Type
                                        </Typography>
                                        <Typography variant="body1">
                                            {item.accType}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            IFSC Code
                                        </Typography>
                                        <Typography variant="body1">
                                            {item.ifscCode}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Default Bank
                                        </Typography>
                                        <Typography variant="body1">
                                            {item.isprimary ? 'Yes' : 'No'}
                                        </Typography>
                                    </Grid>

                                    {/* <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Preferred Communication Mode
                                        </Typography>
                                        <Typography variant="body1">
                                            {getCommunicationMode(
                                                item.preferredCommunicationmode
                                            )}
                                        </Typography>
                                    </Grid> */}
                                </Grid>
                            </Stack>
                        )
                )}
            </Box>
        </AgentDocumentStyles>
    )
}
