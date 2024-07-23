import { East, NavigateNext, CheckCircle } from '@mui/icons-material'
import {
    Stack,
    Typography,
    Card,
    List,
    ListItem,
    IconButton,
    ListItemIcon,
    Box,
    ListItemText,
    Divider,
} from '@mui/material'

export const AgentTargetsInfo = () => (
    <Stack>
        <Stack
            className="content-between"
            // onClick={() =>
            //     navigate(
            //         `/${userLoggedInData?.userid}/agent-profile/goals`
            //     )
            // }
        >
            <Typography variant="h5">Ongoing Targets</Typography>
            <Typography variant="body2">
                <East className="east-icon" />
            </Typography>
        </Stack>
        <Card sx={{ p: 2, borderRadius: 3 }}>
            <List className="progress-list" disablePadding>
                <ListItem
                    secondaryAction={
                        <IconButton edge="end" aria-label="delete">
                            <NavigateNext />
                        </IconButton>
                    }
                >
                    <ListItemIcon>
                        <Box
                            component="img"
                            src="/assets/icons/clock_loader_40.svg"
                        />
                    </ListItemIcon>
                    <ListItemText primary="Training and Certifications" />
                </ListItem>
                <Divider />
                <ListItem
                    secondaryAction={
                        <IconButton edge="end" aria-label="delete">
                            <NavigateNext />
                        </IconButton>
                    }
                >
                    <ListItemIcon>
                        <Box
                            component="img"
                            src="/assets/icons/clock_loader_60.svg"
                        />
                    </ListItemIcon>
                    <ListItemText primary="Average Premium Increase" />
                </ListItem>
                <Divider />
                <ListItem
                    secondaryAction={
                        <IconButton edge="end" aria-label="delete">
                            <NavigateNext />
                        </IconButton>
                    }
                >
                    <ListItemIcon>
                        <CheckCircle color="success" />
                    </ListItemIcon>
                    <ListItemText primary="Cross-Selling Objective" />
                </ListItem>
            </List>
        </Card>
    </Stack>
)
