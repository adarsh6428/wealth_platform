import { useEffect, useState } from 'react'
import { useAgentDetails, useUpdateAgent } from 'src/AgentManagerModules'
import { useAgentBoardingContext, useAgentManagerContext } from 'src/providers'
import { useSendOnboarding } from '.'

interface IUseAgentDrawerFunction {
    fetchGetAgentMasterData: () => void
    agentDetailsId: string
}

export const useAgentDrawerFunction = ({
    fetchGetAgentMasterData,
    agentDetailsId,
}: IUseAgentDrawerFunction) => {
    const { agentManagerDetailAPI } = useAgentManagerContext()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { sendOnboardingMutation } = useSendOnboarding()
    const { updateAgentDetail } = useUpdateAgent()
    const { setSearchText, getAgentDetails } = useAgentDetails()

    useEffect(() => {
        setSearchText(agentDetailsId)
    }, [agentDetailsId, setSearchText])

    const formatDate = (date: string) => {
        const dbdate = new Intl.DateTimeFormat('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(new Date(date ?? new Date()))
        return dbdate
    }

    const handleSendonboarding = () => {
        sendOnboardingMutation.mutate(
            {
                userid: agentDetailAPI?.userId ?? '',
                statuscode: 'ONBD',
            },
            {
                onSuccess: () => {
                    updateAgentDetail.mutate(
                        {
                            userId: agentDetailAPI?.userId ?? '',
                            loggedUserID: agentManagerDetailAPI?.userid ?? '',
                            stagecode: 'ONBD',
                        },
                        {
                            onSuccess: () => {
                                fetchGetAgentMasterData()
                                getAgentDetails.refetch()
                            },
                        }
                    )
                },
            }
        )
    }

    const handleDenyOnboarding = () => {
        updateAgentDetail.mutate(
            {
                userId: agentDetailAPI?.userId ?? '',
                loggedUserID: agentManagerDetailAPI?.userid ?? '',
                stagecode: 'AREJ',
            },
            {
                onSuccess: () => {
                    fetchGetAgentMasterData()
                    getAgentDetails.refetch()
                },
            }
        )
    }

    const handleApproveAgent = () => {
        updateAgentDetail.mutate(
            {
                userId: agentDetailAPI?.userId ?? '',
                loggedUserID: agentManagerDetailAPI?.userid ?? '',
                stagecode: 'APPD',
            },
            {
                onSuccess: () => {
                    fetchGetAgentMasterData()
                    getAgentDetails.refetch()
                },
            }
        )
    }

    const [open, setOpen] = useState(false)

    const handleClickOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

    return {
        agentDetailAPI,
        formatDate,
        handleClickOpen,
        handleApproveAgent,
        handleDenyOnboarding,
        handleSendonboarding,
        handleClose,
        open,
    }
}
