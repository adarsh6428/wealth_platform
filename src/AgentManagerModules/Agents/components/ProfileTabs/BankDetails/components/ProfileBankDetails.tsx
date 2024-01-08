import NavigateNextOutlinedIcon from '@mui/icons-material/NavigateNextOutlined'
import { Box, Button, Divider, Grid, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useAgentBoardingContext } from 'src/providers'
import { AgentDocumentStyles } from '../..'

export const ProfileBankDetails = () => {
    const [activeDocNumber, setActiveDocNumber] = useState<number>(0)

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
                            <Typography className="title">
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
                                <NavigateNextOutlinedIcon />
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
                            >
                                <Typography className="title">
                                    Account Details
                                </Typography>

                                <Grid
                                    container
                                    spacing={3}
                                    sx={{ marginTop: 1 }}
                                >
                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Account Holder Name
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.accHoldername}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Bank Account Number
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.bankaccountno}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Account Type
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.accType}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            IFSC Code
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.ifscCode}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Default Bank
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.isprimary ? 'Yes' : 'No'}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Preferred Communication Mode
                                        </Typography>
                                        <Typography className="details-info">
                                            {getCommunicationMode(
                                                item.preferredCommunicationmode
                                            )}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </Stack>
                        )
                )}
            </Box>
        </AgentDocumentStyles>
    )
}
