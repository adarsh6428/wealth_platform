import { useTheme } from '@mui/material'
import { useEffect, useState } from 'react'
import { useAgentDetails, useUpdateAgent } from 'src/AgentManagerModules'
import { useAgentBoardingContext, useAgentManagerContext } from 'src/providers'
import { useSendOnboarding, useUserQuestionAnswers } from '.'

interface IUseAgentDrawerFunction {
    fetchGetAgentMasterData: () => void
    agentDetailsId: string
}

export const useAgentDrawerFunction = ({
    fetchGetAgentMasterData,
    agentDetailsId,
}: IUseAgentDrawerFunction) => {
    const theme = useTheme()

    const [open, setOpen] = useState(false)
    const [showDocDialog, setShowDocDialog] = useState<boolean>(false)
    const [openDocUserId, setOpenDocUserId] = useState<number>(0)

    const { questionAnswerData, getUserQuestionAnswers } =
        useUserQuestionAnswers()
    const { agentManagerDetailAPI } = useAgentManagerContext()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { sendOnboardingMutation } = useSendOnboarding()
    const { updateAgentDetail } = useUpdateAgent()
    const { setSearchText, getAgentDetails } = useAgentDetails()

    const circularProgressColors: [string, string, string] = [
        theme.palette.error.main,
        theme.palette.warning.light,
        theme.palette.common.lightGreen2 ?? '',
    ]

    useEffect(() => {
        setSearchText(agentDetailsId)
    }, [agentDetailsId, setSearchText])

    const handleClickOpen = () => {
        getUserQuestionAnswers.mutate({
            userId: agentDetailsId,
            isRandom: '0',
        })
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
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

    const handleKycDocDialog = () => {
        setShowDocDialog(!showDocDialog)
    }

    const showKycDocDialog = (id: number) => {
        setOpenDocUserId(id)
        setShowDocDialog(true)
    }

    let fullAddress = ''
    const addressFields = [
        'addressline1',
        'addressline2',
        'addressline3',
        'addressline4',
        'addressline5',
        'cityname',
        'statename',
        'pincode',
    ]

    const permanentAddress =
        agentDetailAPI?.userAddresses?.find(
            (address) => address.addressType === 'Permanent'
        ) ?? {}
    if (permanentAddress) {
        fullAddress = Object.entries(permanentAddress)
            .filter(
                ([key, value]) => addressFields?.includes(key) && value !== ''
            )
            ?.map(([key, value]) => value)
            ?.join(', ')
    }

    return {
        agentDetailAPI,
        handleApproveAgent,
        handleDenyOnboarding,
        handleSendonboarding,
        handleClickOpen,
        handleClose,
        getUserQuestionAnswers,
        questionAnswerData,
        open,
        showDocDialog,
        openDocUserId,
        handleKycDocDialog,
        showKycDocDialog,
        circularProgressColors,
        fullAddress,
    }
}
