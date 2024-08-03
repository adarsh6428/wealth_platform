import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { AddClaimDialog, PortfolioItem } from '.'

interface PortfolioDetailsDrawerProps {
    portfolioDetailsOpen: boolean
    handlePortfolioDetailsDrawer: () => void
    portfolioInfo: PortfolioItem
}
export const PortfolioDetailsDrawer: React.FC<PortfolioDetailsDrawerProps> = ({
    portfolioDetailsOpen,
    handlePortfolioDetailsDrawer,
    portfolioInfo,
}) => {
    const theme = useTheme()
    const [showClaimDialog, setShowClaimDialog] = useState<boolean>(false)

    const handleShowClaimDialog = () => {
        setShowClaimDialog(!showClaimDialog)
    }

    return (
        <Drawer
            open={portfolioDetailsOpen}
            onClose={handlePortfolioDetailsDrawer}
            anchor="right"
            PaperProps={{
                sx: {
                    background: theme.palette.common.black,
                    padding: '20px',
                    width: '100%',
                    maxWidth: '450px',
                },
            }}
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            <PortfolioDetailsDrawerStyles>
                <Stack className="content-between">
                    <Typography variant="h5">More Details</Typography>
                    <IconButton
                        onClick={() => handlePortfolioDetailsDrawer()}
                        aria-label="Close more details"
                    >
                        <Close />
                    </IconButton>
                </Stack>
                <Divider className="divider" />
                <Stack
                    sx={{
                        marginTop: 2,
                        marginBottom: 2,
                        gap: 2,
                        flexDirection: 'row',
                        alignItems: 'flex-start',
                    }}
                >
                    <Box
                        width={140}
                        height={70}
                        component="img"
                        alt="Images"
                        src="https://picsum.photos/140/70"
                    />
                    <Chip label={portfolioInfo?.status} />
                </Stack>
                <Typography variant="h6">{portfolioInfo?.planName}</Typography>
                <Typography variant="body2" className="light-text">
                    {portfolioInfo?.insuranceType}
                </Typography>
                <Divider className="divider" />
                <Typography variant="h6">Premium Details</Typography>
                <Stack className="content-between mtb">
                    <Typography variant="body2" className="light-text">
                        Premium
                    </Typography>
                    <Typography variant="body1">
                        {`₹${portfolioInfo?.amounts.premiumDetails.premiumAmount.toLocaleString(
                            'en-IN'
                        )}`}
                    </Typography>
                </Stack>
                <Stack className="content-between mtb">
                    <Typography variant="body2" className="light-text">
                        Frequency
                    </Typography>
                    <Typography variant="body1">
                        {portfolioInfo?.amounts.premiumDetails.frequency}
                    </Typography>
                </Stack>
                <Stack className="content-between mtb">
                    <Typography variant="body2" className="light-text">
                        Paid to Date
                    </Typography>
                    <Typography variant="body1">
                        {portfolioInfo?.amounts.premiumDetails.paidDate}
                    </Typography>
                </Stack>
                <Divider className="divider" />
                <Typography variant="h6">Coverage</Typography>
                <Stack className="content-between mtb">
                    <Typography variant="body2" className="light-text">
                        Basic
                    </Typography>
                    <Typography variant="body1">
                        {`₹${portfolioInfo?.amounts.coverage.coverageAmount.toLocaleString(
                            'en-IN'
                        )}`}
                    </Typography>
                </Stack>
                {portfolioInfo?.amounts.coverage.riders.map((item) => (
                    <Stack key={item.name} className="content-between mtb">
                        <Typography variant="body2" className="light-text">
                            {item?.name}
                        </Typography>
                        <Typography variant="body1">
                            {`₹${item?.amount.toLocaleString('en-IN')}`}
                        </Typography>
                    </Stack>
                ))}

                <Stack className="content-between mtb">
                    <Typography variant="body2" className="light-text">
                        Total
                    </Typography>
                    <Typography variant="body1">
                        {`₹${portfolioInfo?.amounts.totalAmount.toLocaleString(
                            'en-IN'
                        )}`}
                    </Typography>
                </Stack>

                <Stack className="footer-btns">
                    <Button
                        variant="outlined"
                        className="footer-btn"
                        onClick={() => handleShowClaimDialog()}
                    >
                        Add Claim
                    </Button>
                    <Button variant="outlined" className="footer-btn">
                        Service Request
                    </Button>
                </Stack>

                <AddClaimDialog
                    showClaimDialog={showClaimDialog}
                    handleShowClaimDialog={handleShowClaimDialog}
                    portfolioInfo={portfolioInfo}
                />
            </PortfolioDetailsDrawerStyles>
        </Drawer>
    )
}

const PortfolioDetailsDrawerStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        '&.mtb': {
            marginTop: theme.spacing(1),
            marginBottom: theme.spacing(1),
        },
    },
    '.divider': {
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    '.light-text': {
        opacity: 0.7,
    },
    '.footer-btns': {
        position: 'absolute',
        bottom: 0,
        flexDirection: 'row',
        padding: theme.spacing(2),
        width: '100%',
        left: 0,
        gap: theme.spacing(2),
        '.footer-btn': {
            flex: 1,
        },
    },
}))
