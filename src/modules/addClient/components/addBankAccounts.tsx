import { Stack, Typography } from '@mui/material'
import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AddAccounts } from 'src/components/shared'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { useCustomerStore } from '../hooks'

export const AddBankAccounts = () => {
    const { setIsDeclarationsOpen, setIsAddClientOpen } = useAddClientContext()
    const [searchParam, setSearchParam] = useSearchParams()
    const { customerId, setAddClientStepStore } = useCustomerStore()

    const onSuccessAction = useCallback(() => {
        searchParam.set('declare', 'true')
        setSearchParam(searchParam)
        setIsDeclarationsOpen(true)
    }, [setIsDeclarationsOpen, searchParam, setSearchParam])

    useEffect(() => {
        const isDeclareOpen = searchParam.get('declare') === 'true'
        setIsDeclarationsOpen(isDeclareOpen)
    }, [searchParam, setIsDeclarationsOpen])

    return (
        <Stack minHeight="100vh">
            <Typography p={2} variant="h5" fontWeight={800}>
                Bank Details
            </Typography>
            <AddAccounts
                maxAccounts={5}
                skipForNowAction={() => setIsDeclarationsOpen(true)}
                onSuccessAction={onSuccessAction}
                customerId={customerId ?? ''}
                saveAndExitAction={() => {
                    setAddClientStepStore(EAddClientSteps.addBankAccounts)
                    setIsAddClientOpen(false)
                }}
            />
        </Stack>
    )
}
