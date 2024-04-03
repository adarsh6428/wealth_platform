import {
    Alert,
    Card,
    Checkbox,
    Divider,
    Stack,
    Typography,
} from '@mui/material'
import { useCountryContext } from 'src/providers'
import { ICart, convertTimestamp, getFriendlyDateOfMonth } from 'src/utilities'

type TData = Pick<
    ICart,
    | 'cartid'
    | 'fundname'
    | 'type'
    | 'amount'
    | 'status'
    | 'description'
    | 'folionumber'
    | 'sipStartDate'
    | 'sipEndDate'
    | 'mandatename'
    | 'mandateAccountno'
    | 'mandateType'
    | 'toSchemename'
    | 'sipfreq'
    | 'noOfInstallments'
    | 'sipdate'
>

interface AuthOrderCard {
    type: 'auth'
    checked: boolean
    checkboxHandler: () => void
}

interface TransactionOrderCard {
    type: 'transaction'
}

type OrderCardProps = {
    data: TData
} & (AuthOrderCard | TransactionOrderCard)

export const OrderCard = (props: OrderCardProps) => {
    const { formatCurrency } = useCountryContext()
    const { data, type } = props
    return (
        <Card
            key={data.cartid}
            sx={{
                p: 2,
                backgroundColor: 'background.paper',
                display: 'grid',
                gap: 1,
                borderRadius: 5,
            }}
        >
            <Stack direction="row" justifyContent="space-between" width="100%">
                <Stack direction="row" gap={1} flex={1} alignItems="start">
                    {type === 'auth' && (
                        <Checkbox
                            sx={{ p: 0 }}
                            checked={props.checked}
                            onClick={props.checkboxHandler}
                        />
                    )}
                    <Stack flex={1} gap={2}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            gap={1}
                        >
                            <Stack gap={1}>
                                <Typography variant="caption" fontWeight="bold">
                                    Mutual Fund
                                </Typography>
                                <Typography variant="h6" width="98%">
                                    {data.toSchemename || data.fundname}
                                </Typography>
                            </Stack>
                            <Stack gap={1}>
                                <Typography
                                    variant="caption"
                                    textAlign="right"
                                    textTransform="capitalize"
                                >
                                    {data.type}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    fontWeight={700}
                                    textAlign="right"
                                >
                                    {formatCurrency(data.amount)}
                                </Typography>
                            </Stack>
                        </Stack>
                        {type === 'transaction' &&
                            data.status?.toLowerCase() === 'failed' && (
                                <Alert
                                    sx={{
                                        padding: '0px 5px',
                                        wordBreak: 'break-word',
                                    }}
                                    severity="error"
                                >
                                    <Typography component="span">
                                        {data.description}
                                    </Typography>
                                </Alert>
                            )}
                        <Stack gap={1}>
                            {data.toSchemename && (
                                <>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            Origin Fund
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                        >
                                            {data.fundname}
                                        </Typography>
                                    </Stack>
                                    <Divider />
                                </>
                            )}
                            {data.folionumber != null && (
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography variant="body2">
                                        Folio No.
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                        textAlign="end"
                                    >
                                        {data.folionumber}
                                    </Typography>
                                </Stack>
                            )}
                            {data.sipdate && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            On Date
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textAlign="end"
                                        >
                                            {getFriendlyDateOfMonth(
                                                data.sipdate
                                            )}
                                        </Typography>
                                    </Stack>
                                </>
                            )}
                            {data.sipStartDate != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            Start Date
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textAlign="end"
                                        >
                                            {convertTimestamp(
                                                data.sipStartDate
                                            )}
                                        </Typography>
                                    </Stack>
                                </>
                            )}
                            {data.sipEndDate != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            End Date
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textAlign="end"
                                        >
                                            {convertTimestamp(data.sipEndDate)}
                                        </Typography>
                                    </Stack>
                                </>
                            )}

                            {data.sipfreq != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            Frequency
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textAlign="end"
                                            textTransform="capitalize"
                                        >
                                            {data.sipfreq?.toLowerCase()}
                                        </Typography>
                                    </Stack>
                                </>
                            )}
                            {data.noOfInstallments != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            No of Installments
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textAlign="end"
                                        >
                                            {data.noOfInstallments}
                                        </Typography>
                                    </Stack>
                                </>
                            )}
                            {data.mandatename != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            Mandate Name
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                        >
                                            {data.mandatename}
                                        </Typography>
                                    </Stack>
                                </>
                            )}
                            {data.mandateAccountno != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            Mandate Account
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                        >
                                            {data.mandateAccountno}
                                        </Typography>
                                    </Stack>
                                </>
                            )}
                            {data.mandateType != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            Mandate Method
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                        >
                                            {data.mandateType === 'X'
                                                ? 'Physical'
                                                : 'Netbanking'}
                                        </Typography>
                                    </Stack>
                                </>
                            )}
                            {/* <Divider />
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography variant="body2">
                            Agent ARN
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                            ----------
                        </Typography>
                    </Stack> */}
                        </Stack>
                    </Stack>
                </Stack>
            </Stack>
        </Card>
    )
}
