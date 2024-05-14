import {
    Box,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { LoadingAnimation } from 'src/components'
import { useCountryContext } from 'src/providers'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { useTransaction } from './hooks/useTransaction'
import { MutualFundsHeader } from './mutualFundsHeader'

export function TransactionsPage() {
    const theme = useTheme()
    const [showShareTransacDialog, setShowShareTransacDialog] = useState(false)
    // const { formData } = useMutualFundsContext()
    const { allTransactionAPIResp, getAllTransactions } = useTransaction()
    const { fundId } = useParams()
    const { formatCurrency } = useCountryContext()
    const showShareTransac = () => {
        setShowShareTransacDialog(true)
    }
    // const form = useForm({
    //     defaultValues: {
    //         fromDate: formData?.fromDate,
    //         toDate: formData?.toDate,
    //         transactionType: 0,
    //         purpose: 0,
    //     },
    //     resolver: yupResolver(
    //         yup.object({
    //             dob: yup.date().required('Required Field'),
    //             fromDate: yup.date().required('Required Field'),
    //             toDate: yup.date().required('Required Field'),
    //             transactionType: yup
    //                 .number()
    //                 .transform((value) => (Number.isNaN(value) ? 0 : value))
    //                 .min(0, 'Required Field'),
    //             purpose: yup
    //                 .number()
    //                 .transform((value) => (Number.isNaN(value) ? 0 : value))
    //                 .min(0, 'Required Field'),
    //         })
    //     ),
    // })

    return (
        <>
            <MutualFundsHeader
            // showShareIcon
            // shareTransactionsCallback={() => showShareTransac()}
            />
            {getAllTransactions.isLoading && <LoadingAnimation />}

            <TransactionStyled>
                {!allTransactionAPIResp?.length &&
                    !getAllTransactions.isLoading && (
                        <Typography py={3} textAlign="center" variant="h5">
                            No transactions found!
                        </Typography>
                    )}
                {allTransactionAPIResp?.map((transaction, index) => (
                    <Box component="div" key="transactions">
                        <Stack px={2}>
                            <Stack
                                justifyContent="space-between"
                                direction="row"
                            >
                                <Typography
                                    component="h3"
                                    flex={1}
                                    variant="caption"
                                >
                                    {transaction.type}
                                </Typography>
                                <Typography
                                    component="h3"
                                    flex={1}
                                    textAlign="right"
                                    variant="caption"
                                >
                                    {convertTimestamp(transaction.date)}
                                </Typography>
                            </Stack>
                            <Stack
                                justifyContent="space-between"
                                direction="row"
                                sx={{ display: 'flex', alignItems: 'baseline' }}
                            >
                                <Typography
                                    component="h3"
                                    variant="overline"
                                    lineHeight={theme.spacing(3)}
                                    width="70%"
                                >
                                    {transaction.fundName}
                                </Typography>
                                <Stack>
                                    <Typography
                                        component="h3"
                                        flex={1}
                                        textAlign="right"
                                        variant="overline"
                                        sx={{
                                            color: theme.palette.common
                                                .lightGreen,
                                        }}
                                    >
                                        {formatCurrency(
                                            Math.trunc(
                                                (transaction?.amount ?? 0) * 100
                                            ) / 100,
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            }
                                        )}
                                    </Typography>
                                </Stack>
                            </Stack>
                            {index < allTransactionAPIResp.length - 1 ? (
                                <Divider sx={{ my: theme.spacing(1) }} />
                            ) : null}
                        </Stack>
                    </Box>
                ))}
            </TransactionStyled>
            {/* <ReportsDialog
                open={showShareTransacDialog}
                PaperProps={{
                    sx: {
                        position: 'absolute',
                        borderRadius: 4,
                        width: '90%',
                        minHeight: '300px',
                        backgroundColor: theme.palette.background.paper,
                    },
                }}
            >
                <FormProvider {...form}>
                    <Stack p={2} gap={2}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Typography variant="h4">
                                Send Statement of Transactions
                            </Typography>
                        </Stack>
                        <Stack direction="column">
                            <DateInput
                                variant="light"
                                name="fromDate"
                                label="From Date"
                            />
                            <DateInput
                                variant="light"
                                name="toDate"
                                label="T3o Date"
                            />
                            <DropDown
                                label="Transaction Type"
                                name="TransactionType"
                                sx={{ backgroundColor: 'background.paper' }}
                                options={[
                                    {
                                        label: 'All',
                                        value: 'All',
                                    },
                                    {
                                        label: 'opt1',
                                        value: 'opt1',
                                    },
                                ]}
                            />
                            <DropDown
                                label="Purpose"
                                name="purpose"
                                sx={{ backgroundColor: 'background.paper' }}
                                options={[
                                    {
                                        label: 'All',
                                        value: 'All',
                                    },
                                    {
                                        label: 'Permanent',
                                        value: 'permanent',
                                    },
                                ]}
                            />
                            <Stack
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ py: 2 }}
                            >
                                <Typography variant="body2">
                                    PDF Doc. | Password is PAN in all caps.
                                </Typography>
                            </Stack>
                            <Stack justifyContent="space-between">
                                <Button
                                    fullWidth
                                    variant="contained"
                                    sx={{ mb: theme.spacing(2) }}
                                >
                                    SEND VIA EMAIL
                                </Button>
                                <Button
                                    variant="outlined"
                                    color="secondary"
                                    sx={{ mb: theme.spacing(2) }}
                                >
                                    SEND VIA WHATSAPP
                                </Button>
                                <Button
                                    variant="text"
                                    color="secondary"
                                    // sx={{ mb: theme.spacing(2) }}
                                    onClick={() =>
                                        setShowShareTransacDialog(false)
                                    }
                                >
                                    Cancel
                                </Button>
                            </Stack>
                        </Stack>
                    </Stack>
                </FormProvider>
            </ReportsDialog> */}
        </>
    )
}

const TransactionStyled = styled(Stack)(({ theme }) => ({
    paddingTop: 2,
}))
// const ReportsDialog = styled(Dialog)(({ theme }) => ({}))
