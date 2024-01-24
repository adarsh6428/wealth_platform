import { Stack, Typography } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { AddAccounts } from 'src/components/shared'
import { useAddClientContext } from 'src/providers'
import { useCustomerStore } from '../hooks'

export const AddBankAccounts = () => {
    const { setIsDeclarationsOpen, setIsAddClientOpen } = useAddClientContext()
    const [searchParam] = useSearchParams()
    const { customerId } = useCustomerStore()

    return (
        <Stack minHeight="100vh">
            <Typography p={2} variant="h5" fontWeight={800}>
                Bank Details
            </Typography>
            <AddAccounts
                maxAccounts={5}
                skipForNowAction={() => setIsDeclarationsOpen(true)}
                onSuccessAction={() => setIsDeclarationsOpen(true)}
                customerId={customerId ?? ''}
                saveAndExitAction={() => setIsAddClientOpen(false)}
            />
        </Stack>
    )
}
