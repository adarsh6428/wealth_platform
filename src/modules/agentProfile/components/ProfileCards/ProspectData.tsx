import { East } from '@mui/icons-material'
import { Card, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useAgentProfile } from '../..'

export const ProspectData = () => {
    const navigate = useNavigate()
    const { prospectCount } = useAgentProfile()
    return (
        <Stack>
            <Stack className="content-between">
                <Typography variant="h5">Prospects</Typography>
                <Typography
                    variant="body2"
                    onClick={() =>
                        navigate(`/sell?tab=STARTNEW&start-new-tab=prospects`)
                    }
                >
                    <East className="east-icon" />
                </Typography>
            </Stack>
            <Card sx={{ p: 2, borderRadius: 3 }}>
                <Stack>
                    <Typography variant="h4">{prospectCount}</Typography>
                    <Typography variant="body2" sx={{ fontSize: '14px' }}>
                        Prospects assigned
                    </Typography>
                </Stack>
            </Card>
        </Stack>
    )
}
