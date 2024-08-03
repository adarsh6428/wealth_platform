import { ExpandLess } from '@mui/icons-material'
import { Card, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { IagentDetails, Nullable } from 'src/utilities'

export const AgentDetailsCard = ({
    agentDetails,
}: {
    agentDetails: Nullable<IagentDetails>
}) => {
    const [isCollapseOpen, setIsCollapseOpen] = useState(false)
    const agentData = [
        {
            name: 'Sales Agent',
            value: `${agentDetails?.firstName} ${agentDetails?.lastName}`,
        },
        {
            name: 'WealthRight ID',
            value: agentDetails?.userId,
        },
        {
            name: 'Phone',
            value: agentDetails?.mobileNumber,
        },
    ]

    return (
        <Card sx={{ p: 2, borderRadius: 3 }}>
            <Stack
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                onClick={() => setIsCollapseOpen(!isCollapseOpen)}
            >
                <Typography variant="h5">Agent Information</Typography>
                <IconButton>
                    <ExpandLess
                        sx={{
                            transform: isCollapseOpen ? '' : 'rotate(180deg)',
                            transition: '0.3s',
                        }}
                    />
                </IconButton>
            </Stack>
            <Collapse in={isCollapseOpen}>
                <Stack gap={2} mt={2}>
                    {agentData?.map((info) => (
                        <Stack key={info.name} gap={0.25}>
                            <Typography
                                variant="body1"
                                sx={{ color: '#8c9597' }}
                            >
                                {info.name}
                            </Typography>
                            <Typography variant="body1" fontWeight={700}>
                                {info.value ?? '-'}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Collapse>
        </Card>
    )
}
