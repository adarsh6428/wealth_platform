import { East } from '@mui/icons-material'
import {
    Avatar,
    AvatarGroup,
    Box,
    Card,
    Stack,
    Typography,
} from '@mui/material'

export const BadgesInfo = () => (
    <Stack>
        <Stack className="content-between">
            <Typography variant="h5">Badges</Typography>
            <Typography variant="body2">
                <East className="east-icon" />
            </Typography>
        </Stack>

        <Card sx={{ p: 2, borderRadius: 3 }}>
            <Box className="badges-img-group">
                <AvatarGroup>
                    <Avatar
                        alt="Remy Sharp"
                        src="https://picsum.photos/50/50"
                    />
                    <Avatar
                        alt="Remy Sharp"
                        src="https://picsum.photos/50/50"
                    />
                    <Avatar
                        alt="Remy Sharp"
                        src="https://picsum.photos/50/50"
                    />
                </AvatarGroup>
            </Box>
            <Typography variant="body2">
                You&apos;ve collected 3 so far
            </Typography>
        </Card>
    </Stack>
)
