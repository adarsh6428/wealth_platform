import { Container, Stack } from '@mui/material'
import { AgentManagerEfficiency } from '.'
import { AgentManagerActionItem } from './AgentManagerActionItem'
import { AgentManagerPipeLine } from './AgentMangerPipeLine'

export const AgentManagerDashboard = () => (
    <Container disableGutters sx={{ p: 2 }}>
        <Stack direction="column" gap={4}>
            <AgentManagerActionItem />
            <AgentManagerEfficiency />
            <AgentManagerPipeLine />
            {/* <AgentMangerInsuranceBusiness />
            <AgentManagerOtherBusiness /> */}
        </Stack>
    </Container>
)
