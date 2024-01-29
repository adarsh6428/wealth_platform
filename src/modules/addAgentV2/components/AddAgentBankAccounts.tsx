import { Stack, Typography } from '@mui/material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAgentDetails } from 'src/AgentManagerModules'
import { useAgentOnboardStore } from 'src/providers'
import { EAddAgentSteps, useAddAgentContext } from 'src/providers/addAgent'
import { AddAccounts } from './addAgentBanks'

export const AddAgentBankAccounts = () => {
    useAgentDetails()
    const { setIsDeclarationsOpen, setActiveStep, AgentData } =
        useAddAgentContext()
    const [searchParam] = useSearchParams()
    const navigate = useNavigate()
    const customerId = searchParam.get('id') || undefined
    const { reset } = useAgentOnboardStore()
    const onSaveExit = () => {
        reset()
        navigate('/agent-onboarding/login')
    }

    return (
        <Stack minHeight="100vh">
            <Typography p={2} variant="h5" fontWeight={800}>
                Bank Details
            </Typography>
            <AddAccounts
                maxAccounts={5}
                skipForNowAction={() => setIsDeclarationsOpen(true)}
                onSuccessAction={() => setActiveStep(EAddAgentSteps.aboutYou)}
                customerId={customerId}
                saveAndExitAction={() => onSaveExit()}
            />
        </Stack>
    )
}
