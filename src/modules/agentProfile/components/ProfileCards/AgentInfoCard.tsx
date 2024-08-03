import { East } from '@mui/icons-material'
import { Box, Card, IconButton, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useLoginStore } from 'src/providers'
import { IagentDetails, Nullable } from 'src/utilities'

export const AgentInfoCard = ({
    agentDetails,
}: {
    agentDetails: Nullable<IagentDetails>
}) => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    return (
        <Card>
            <Stack
                flexDirection="row"
                justifyContent="space-between"
                gap={2}
                padding={2}
            >
                <Stack flexDirection="row" flex={1} alignItems="center" gap={2}>
                    <Box
                        component="img"
                        src={
                            agentDetails?.userDocs.find(
                                (doc) => doc.shortname === 'APP'
                            )?.docpath ?? '/assets/icons/addUserIcon.svg'
                        }
                        borderRadius="100%"
                        height={60}
                        width={60}
                        border="2px solid white"
                        alt="user-icon"
                    />
                    <Stack>
                        <Typography
                            variant="body1"
                            fontWeight={700}
                        >{`${agentDetails?.firstName ?? ''} ${agentDetails?.lastName ?? ''}`}</Typography>
                        <Typography
                            variant="body2"
                            sx={{ opacity: '0.5', fontWeight: 300 }}
                        >
                            {agentDetails?.arn ?? ''}
                        </Typography>
                    </Stack>
                </Stack>
                <IconButton
                    onClick={() =>
                        navigate(
                            `/${userLoggedInData?.userid}/agent-profile/info`
                        )
                    }
                    aria-label="delete"
                >
                    <East className="east-icon" />
                </IconButton>
            </Stack>
        </Card>
    )
}
