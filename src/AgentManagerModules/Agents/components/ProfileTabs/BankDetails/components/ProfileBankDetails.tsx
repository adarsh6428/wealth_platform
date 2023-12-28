import NavigateNextOutlinedIcon from '@mui/icons-material/NavigateNextOutlined'
import {
    Box,
    Button,
    Divider,
    Grid,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { AgentDocumentStyles } from '../..'

export const ProfileBankDetails = () => {
    const theme = useTheme()
    const [activeDocNumber, setActiveDocNumber] = useState<number>(0)

    const handleShowCertificate = (value: number) => {
        setActiveDocNumber(value)
    }

    const bankDetails = [
        {
            id: 1,
            accountHolderName: 'Rohan Vikram Sharma',
            accountNumber: '1356321589645125',
            accountType: 'Savings Account',
            IfscCode: 'HDFC0000001',
            defaultBank: 'Yes',
            preferredMode: 'Mobile',
        },
        {
            id: 2,
            accountHolderName: 'Rohan Vikram Sharma',
            accountNumber: '7890123456789012',
            accountType: 'Checking Account',
            IfscCode: 'ICICI0000123',
            defaultBank: 'No',
            preferredMode: 'Online',
        },
        {
            id: 3,
            accountHolderName: 'Rohan Vikram Sharma',
            accountNumber: '9876543210123456',
            accountType: 'Savings Account',
            IfscCode: 'AXIS0000456',
            defaultBank: 'No',
            preferredMode: 'Email',
        },

        {
            id: 4,
            accountHolderName: 'Rohan Vikram Sharma',
            accountNumber: '4567890123789012',
            accountType: 'Savings Account',
            IfscCode: 'SBI0000789',
            defaultBank: 'No',
            preferredMode: 'Paper Statement',
        },
    ]

    return (
        <AgentDocumentStyles>
            <Box className="document-container">
                <Stack className="certificate-list">
                    {bankDetails.map((item, index) => (
                        <Stack
                            key={item.accountHolderName}
                            className={`document-list-item ${
                                activeDocNumber === index ? 'active' : ''
                            }`}
                        >
                            <Typography className="title">
                                {item.accountHolderName}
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

                {bankDetails.map(
                    (item, index) =>
                        index === activeDocNumber && (
                            <Stack
                                key={item.accountHolderName}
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
                                            {item.accountHolderName}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Bank Account Number
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.accountNumber}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Account Type
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.accountType}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            IFSC Code
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.IfscCode}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Default Bank
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.defaultBank}
                                        </Typography>
                                    </Grid>

                                    <Grid xs={6} item>
                                        <Typography className="details-item">
                                            Preferred Communication Mode
                                        </Typography>
                                        <Typography className="details-info">
                                            {item.preferredMode}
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
