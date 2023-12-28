import CloseIcon from '@mui/icons-material/Close'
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
import { AddClaimDialog } from '.'
import { PortfolioItem } from '../portfolio.constants'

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
                    <Typography className="drawer-title">
                        More Details
                    </Typography>
                    <IconButton onClick={() => handlePortfolioDetailsDrawer()}>
                        <CloseIcon />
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
                        src="https://picsum.photos/140/70"
                    />
                    <Chip label={portfolioInfo?.status} />
                </Stack>
                <Typography className="sub-title">
                    {portfolioInfo?.planName}
                </Typography>
                <Typography className="text">
                    {portfolioInfo?.insuranceType}
                </Typography>
                <Divider className="divider" />
                <Typography className="sub-title">Premium Details</Typography>
                <Stack className="content-between mtb">
                    <Typography className="text">Premium</Typography>
                    <Typography className="bold">
                        {`₹${portfolioInfo?.amounts.premiumDetails.premiumAmount.toLocaleString(
                            'en-IN'
                        )}`}
                    </Typography>
                </Stack>
                <Stack className="content-between mtb">
                    <Typography className="text">Frequency</Typography>
                    <Typography className="bold">
                        {portfolioInfo?.amounts.premiumDetails.frequency}
                    </Typography>
                </Stack>
                <Stack className="content-between mtb">
                    <Typography className="text">Paid to Date</Typography>
                    <Typography className="bold">
                        {portfolioInfo?.amounts.premiumDetails.paidDate}
                    </Typography>
                </Stack>
                <Divider className="divider" />
                <Typography className="sub-title">Coverage</Typography>
                <Stack className="content-between mtb">
                    <Typography className="text">Basic</Typography>
                    <Typography className="bold">
                        {`₹${portfolioInfo?.amounts.coverage.coverageAmount.toLocaleString(
                            'en-IN'
                        )}`}
                    </Typography>
                </Stack>
                {portfolioInfo?.amounts.coverage.riders.map((item) => (
                    <Stack key={item.name} className="content-between mtb">
                        <Typography className="text">{item?.name}</Typography>
                        <Typography className="bold">
                            {`₹${item?.amount.toLocaleString('en-IN')}`}
                        </Typography>
                    </Stack>
                ))}

                <Stack className="content-between mtb">
                    <Typography className="text">Total</Typography>
                    <Typography className="bold">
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
    '.drawer-title': {
        fontSize: '20px',
        fontWeight: 800,
    },
    '.divider': {
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    '.sub-title': {
        fontSize: '20px',
        fontWeight: 800,
    },
    '.text': {
        fontSize: '16px',
        opacity: 0.7,
        fontWeight: 400,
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
