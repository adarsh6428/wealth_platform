import { yupResolver } from '@hookform/resolvers/yup'
import { CancelOutlined, PauseOutlined } from '@mui/icons-material'
import {
    Alert,
    Card,
    Checkbox,
    Chip,
    Divider,
    Stack,
    Typography,
} from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { DropDown, TextInput } from 'src/components'
import { useCountryContext } from 'src/providers'
import {
    convertTimestamp,
    getFriendlyDateOfMonth,
    ICart,
    yup,
} from 'src/utilities'
import { sipCancelationReason } from 'src/utilities/masters'
import { systematicPlanType } from '../mutualFunds'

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
    | 'orderType'
    | 'reason'
    | 'ceaseBseCode'
>

interface AuthOrderCard {
    type: 'auth'
    checked: boolean
    checkboxHandler: () => void
    // SIPForm: UseFormReturn<
    //     {
    //         otherReason?: yup.Maybe<string | undefined>
    //         reasonCode: string
    //     },
    //     undefined
    // >
    formData: (arg: {
        cartid: number
        CeaseBseCode: string
        Reason?: string
    }) => void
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

    const shouldShowSPField = systematicPlanType.includes(data.type)

    const getLabelAndIcon = (t: string) => {
        switch (t) {
            case 'SIPCancellation':
                return {
                    icon: <CancelOutlined color="secondary" />,
                    label: 'Terminate - SIP',
                }
            case 'STPCancellation':
                return {
                    icon: <CancelOutlined color="secondary" />,
                    label: 'Terminate - STP',
                }
            case 'SWPCancellation':
                return {
                    icon: <CancelOutlined color="secondary" />,
                    label: 'Terminate - SWP',
                }
            case 'SIPPause':
                return {
                    icon: <PauseOutlined color="secondary" />,
                    label: 'Pause - SIP',
                }
            default:
                return {
                    icon: <CancelOutlined color="secondary" />,
                    label: 'Terminate - SIP',
                }
        }
    }

    const SIPForm = useForm({
        defaultValues: {
            reasonCode: data?.ceaseBseCode ?? '',
            otherReason: data?.reason ?? '',
        },
        values: {
            reasonCode: data?.ceaseBseCode ?? '',
            otherReason: data?.reason ?? '',
        },
        resolver: yupResolver(
            yup.object().shape({
                reasonCode: yup.string().required(),
                otherReason: yup
                    .string()
                    .notRequired()
                    .nullable()
                    .when('reasonCode', {
                        is: (value: string) => value === '13',
                        then: (schema) =>
                            schema.required(
                                'Select reason for Unable to Reach'
                            ),
                    }),
            })
        ),
    })

    if (type === 'auth' && data.type === 'SIPCancellation') {
        SIPForm.watch((values) => {
            if (values.reasonCode && values.otherReason) {
                const labelValue = sipCancelationReason.find(
                    (item) => item.value === values.reasonCode
                )?.label

                props.formData({
                    cartid: data.cartid,
                    CeaseBseCode: values.reasonCode,
                    Reason:
                        labelValue === 'Others'
                            ? values.otherReason
                            : labelValue,
                })
            }
        })
    }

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
                                {shouldShowSPField ? (
                                    <Chip
                                        label={getLabelAndIcon(data.type).label}
                                        sx={{
                                            backgroundColor: 'common.darkRed',
                                            maxWidth: 'max-content',
                                            px: 1,
                                            mb: 1,
                                        }}
                                        icon={getLabelAndIcon(data.type).icon}
                                        size="small"
                                    />
                                ) : (
                                    <Typography
                                        variant="caption"
                                        fontWeight="bold"
                                    >
                                        Mutual Fund
                                    </Typography>
                                )}

                                <Typography variant="h6" width="98%">
                                    {data.toSchemename || data.fundname}
                                </Typography>
                            </Stack>
                            <Stack gap={1}>
                                {!shouldShowSPField && (
                                    <>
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
                                    </>
                                )}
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
                            {shouldShowSPField &&
                                data.orderType === 'Pause' &&
                                data.noOfInstallments != null && (
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            Pause Period
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textAlign="end"
                                        >
                                            {data.noOfInstallments} Installments
                                        </Typography>
                                    </Stack>
                                )}
                            {data.folionumber != null && (
                                <>
                                    {data.orderType === 'Pause' && <Divider />}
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
                                </>
                            )}
                            {shouldShowSPField && data.amount != null && (
                                <>
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            SIP Amount.
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textAlign="end"
                                        >
                                            {formatCurrency(data.amount)}
                                        </Typography>
                                    </Stack>
                                </>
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
                                            {shouldShowSPField
                                                ? 'Investment Date'
                                                : 'On Date'}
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
                            {!shouldShowSPField &&
                                data.noOfInstallments != null && (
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

                            {type === 'auth' &&
                                data.type === 'SIPCancellation' && (
                                    <FormProvider {...SIPForm}>
                                        <DropDown
                                            placeholder="Non availability of Funds"
                                            options={sipCancelationReason}
                                            variant="dark"
                                            label="Select reason for cancellation"
                                            name="reasonCode"
                                            sx={{
                                                maxWidth: {
                                                    xs: 318,
                                                    md: '100%',
                                                },
                                            }}
                                        />
                                        {SIPForm.watch('reasonCode') ===
                                            '13' && (
                                            <TextInput
                                                name="otherReason"
                                                label="Please specify the reason"
                                                placeholder="Enter reason"
                                                fullWidth
                                                multiline
                                                minRows={3}
                                            />
                                        )}
                                    </FormProvider>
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
