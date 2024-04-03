import { Grid, Typography } from '@mui/material'
import { AgentManagerActivities } from '.'
import { AgentManagerQuickLinks } from './AgentManagerQuickLink'

export const AgentManagerActionItem = () => (
    <>
        <Typography fontSize={36} fontWeight={900}>
            Action Items
        </Typography>
        <Grid container direction="row" spacing={4}>
            <Grid item xs={12} md={8}>
                <AgentManagerActivities />
            </Grid>
            <Grid item xs={12} md={4}>
                <AgentManagerQuickLinks />
            </Grid>
        </Grid>
    </>
)
