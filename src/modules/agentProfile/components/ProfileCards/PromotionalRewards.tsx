import { East } from '@mui/icons-material'
import {
    Card,
    Chip,
    Divider,
    LinearProgress,
    linearProgressClasses,
    Stack,
    styled,
    Typography,
} from '@mui/material'

export const PromotionalRewards = () => (
    <Stack>
        <Stack className="content-between">
            <Typography variant="h5">Other Promotional Rewards</Typography>
            <Typography variant="body2">
                <East className="east-icon" />
            </Typography>
        </Stack>
        <Card sx={{ p: 2, borderRadius: 3 }} className="promotion-card">
            <Chip className="overview-chip" label="FIXED BONUS" />
            <Typography variant="body1" fontWeight={700}>
                Sell 30 more policies to earn a bonus of ₹20,000!
            </Typography>
            <BorderLinearProgress variant="determinate" value={70} />
            <Typography variant="body2" className="small-text">
                7 SOLD
            </Typography>
            <Divider className="divider" />
            <Chip
                className="overview-chip"
                label="CHANCE TO WIN AN INTERNATIONAL TRIP"
            />
            <Typography variant="body1" fontWeight={700}>
                Complete 20 SIP transactions this year to earn a chance for a
                trip to Bangkok.
            </Typography>
            <BorderLinearProgress variant="determinate" value={40} />
            <Typography variant="body2" className="small-text">
                4 SOLD
            </Typography>
        </Card>
    </Stack>
)

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 5,
    borderRadius: 5,
    marginTop: theme.spacing(1.5),
    maxWidth: '300px',
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: '#1B4753',
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: '#F59E0B',
    },
}))
