import { Stack, Typography } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { EAddAgentSteps, useAddAgentContext } from 'src/providers/addAgent'
import { AddAccounts } from './addAgentBanks'

export const AddAgentBankAccounts = () => {
    const { setIsDeclarationsOpen, setIsAddAgentOpen, setActiveStep } =
        useAddAgentContext()
    const [searchParam] = useSearchParams()
    const customerId = searchParam.get('id') || undefined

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
                saveAndExitAction={() => setIsAddAgentOpen(false)}
            />
        </Stack>
    )
}
