import { MoreVert } from '@mui/icons-material'
import { Box, Card, Divider, Stack, Typography, styled } from '@mui/material'
import { activities, pendingActivities } from './dummyData'

export const Activities = () => (
    <ActivitiesStyled direction="column">
        <Box sx={{ gap: 2, display: 'grid' }}>
            {/* <Calender /> */}
            {activities.map((item) => (
                <Card key={item.label} className="card">
                    <Divider
                        sx={{
                            border: '2px solid',
                            borderColor: 'common.white',
                        }}
                    />
                    <Stack width="100%">
                        <Box display="flex" justifyContent="space-between">
                            <Typography variant="overline">
                                {item.label}
                            </Typography>
                            <Box component="img" src={item.icon} />
                        </Box>
                        <Typography variant="body2">{item.value}</Typography>
                    </Stack>
                </Card>
            ))}

            <Box display="flex">
                <MoreVert />
                <Typography variant="h5" fontWeight={800}>
                    Pending ({pendingActivities.length})
                </Typography>
            </Box>
            {pendingActivities.map((item, index) => (
                <Card key={item.label} className="card">
                    <Divider
                        sx={{
                            border: '2px solid',
                            borderColor: 'common.white',
                        }}
                    />
                    <Stack width="100%">
                        <Box display="flex" justifyContent="space-between">
                            <Typography variant="overline">
                                {item.label}
                            </Typography>
                            <Box component="img" src={item.icon} />
                        </Box>
                        <Typography variant="body2">{item.value}</Typography>
                    </Stack>
                </Card>
            ))}
        </Box>
    </ActivitiesStyled>
)
const ActivitiesStyled = styled(Stack)(({ theme }) => ({
    marginTop: theme.spacing(2),
    gap: theme.spacing(1),
    paddingBottom: theme.spacing(5),
    '.card': {
        padding: theme.spacing(2),
        display: 'flex',
        gap: 10,
    },
}))
