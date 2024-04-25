import { Container, Stack } from '@mui/material'
import { AgentManagerEfficiency } from '.'
import { AgentManagerActionItem } from './AgentManagerActionItem'
import { AgentManagerOtherBusiness } from './AgentManagerOtherBusiness'
import { AgentManagerPipeLine } from './AgentMangerPipeLine'

export const AgentManagerDashboard = () => (
    <Container disableGutters sx={{ p: 2 }}>
        <Stack direction="column" gap={4}>
            <AgentManagerActionItem />
            <AgentManagerEfficiency />
            <AgentManagerPipeLine />
            {/* <AgentMangerInsuranceBusiness /> */}
            <AgentManagerOtherBusiness />
        </Stack>
    </Container>
)
