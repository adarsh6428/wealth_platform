import { Stack, Typography } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { AddAccounts } from 'src/components/shared'

interface IMinorBankAccountDetailsProps {
    onSuccessAction: () => void
    skipForNowAction: () => void
}
export const MinorBankAccountDetails = ({
    onSuccessAction,
    skipForNowAction,
}: IMinorBankAccountDetailsProps) => {
    const [searcParam] = useSearchParams()
    const customerId = searcParam.get('minorClientId') ?? ''
    return (
        <Stack>
            <Typography p={2} variant="h5" fontWeight={800}>
                Minor’s Bank Account Details
            </Typography>
            <AddAccounts
                maxAccounts={5}
                onSuccessAction={() => onSuccessAction()}
                skipForNowAction={() => skipForNowAction()}
                customerId={customerId}
            />
        </Stack>
    )
}
