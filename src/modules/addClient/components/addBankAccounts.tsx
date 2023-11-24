import { Stack, Typography } from '@mui/material'
import { AddAccounts } from 'src/components/shared'
import { useAddClientContext } from 'src/providers'

export const AddBankAccounts = () => {
    const { setIsDeclarationsOpen } = useAddClientContext()

    return (
        <Stack minHeight="100vh">
            <Typography p={2} variant="h5" fontWeight={800}>
                Bank Details
            </Typography>
            <AddAccounts
                maxAccounts={5}
                skipForNowAction={() => setIsDeclarationsOpen(true)}
                onSuccessAction={() => setIsDeclarationsOpen(true)}
            />
        </Stack>
    )
}
