import { InfoOutlined, ReadMoreOutlined } from '@mui/icons-material'
import {
    Box,
    Divider,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
} from '@mui/material'
import { GridColDef } from '@mui/x-data-grid/models/colDef/gridColDef'
import { AxiosError, AxiosResponse } from 'axios'
import { useCallback, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    AllTransaction,
    Holding,
    IHoldings,
    IMfHoldings,
    RelatedCustomerTransactionsAndHolding,
} from 'src/utilities'

export const useMFHoldings = () => {
    const [searchParams] = useSearchParams()
    const [agentMFHoldings, setAgentMFHoldings] = useState<IMfHoldings[]>([])
    const [currentCustomerId, setCurrentCustomerId] = useState<string>('')
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const open = Boolean(anchorEl)
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation()
        setAnchorEl(event.currentTarget)
    }
    const handleClose = useCallback(() => {
        setAnchorEl(null)
    }, [])

    const getAgentMFHoldings = useQuery(
        ['AgentHoldings'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('AgentHoldings', {
                    userId: searchParams.get('agentId') ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentMFHoldings(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: Boolean(searchParams.get('agentId')),
        }
    )

    const portfolioTableColumns: GridColDef[] = [
        {
            field: 'Fullname',
            headerName: 'Customer',
            sortable: true,
            disableColumnMenu: true,
            flex: 5,
            headerClassName: 'hiring-table-header',
            minWidth: 180,
            renderCell: (params) => {
                const {
                    fullname,
                    clientCode,
                    investingFor,
                    jointLife1CustomerName,
                    jointLife2CustomerName,
                    minorCustomerName,
                } = params.row
                let jointNames = []
                if (investingFor === 'JOINT') {
                    jointNames = [
                        jointLife1CustomerName,
                        jointLife2CustomerName,
                    ].filter((name) => name)
                }
                if (investingFor === 'MINOR') {
                    jointNames = [minorCustomerName].filter((name) => name)
                }
                const jointLength = jointNames.length

                return (
                    <Stack>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            spacing={0}
                        >
                            <Typography variant="h6">
                                {fullname}
                                {investingFor === 'JOINT' ||
                                investingFor === 'MINOR'
                                    ? `, +${jointLength}`
                                    : ''}
                            </Typography>
                            {(investingFor === 'JOINT' ||
                                investingFor === 'MINOR') && (
                                <>
                                    <IconButton
                                        onClick={handleClick}
                                        aria-label=""
                                    >
                                        <InfoOutlined
                                            sx={{
                                                color: 'info.light',
                                            }}
                                        />
                                    </IconButton>
                                    <Menu
                                        anchorEl={anchorEl}
                                        open={open}
                                        onClose={handleClose}
                                        PaperProps={{
                                            style: {
                                                background: 'primary.dark',
                                            },
                                        }}
                                    >
                                        {jointNames.map((name, index) => (
                                            <Box key={name}>
                                                <MenuItem sx={{ py: 0.5 }}>
                                                    {name}
                                                </MenuItem>
                                                {index <
                                                    jointNames.length - 1 && (
                                                    <Divider
                                                        sx={{
                                                            my: '0 !important',
                                                        }}
                                                    />
                                                )}
                                            </Box>
                                        ))}
                                    </Menu>
                                </>
                            )}
                        </Stack>
                        <Typography variant="body2" className="user-id">
                            {clientCode} | {investingFor}
                        </Typography>
                    </Stack>
                )
            },
        },
        {
            field: 'transactionCount',
            headerName: 'Transactions In Progress',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            minWidth: 180,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => {
                const { transactionCount } = params.row
                return (
                    <Typography variant="body2">
                        {transactionCount === 0 ? 'None' : transactionCount}
                    </Typography>
                )
            },
        },
        {
            field: 'currentvalue',
            headerName: 'Total Value',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 180,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Typography variant="body2" sx={{ letterSpacing: '1px' }}>
                    {params.row.currentvalue < 0
                        ? `- ₹${Math.abs(parseFloat(params.row.currentvalue.toFixed(2))).toLocaleString('en-IN')}`
                        : `  ₹${parseFloat(params.row.currentvalue.toFixed(2)).toLocaleString('en-IN')}`}
                </Typography>
            ),
        },
        {
            field: 'return',
            headerName: 'Total Returns',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 180,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Typography variant="body2" sx={{ letterSpacing: '1px' }}>
                    {params.row.return < 0
                        ? `- ₹${Math.abs(parseFloat(params.row.return.toFixed(2))).toLocaleString('en-IN')}`
                        : `  ₹${parseFloat(params.row.return.toFixed(2)).toLocaleString('en-IN')}`}
                </Typography>
            ),
        },
        {
            field: 'xirr',
            headerName: 'XIRR',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 100,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Typography variant="body2">{`${params.row.overAllXirr}%`}</Typography>
            ),
        },
        {
            field: 'options',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            headerClassName: 'hiring-table-header',
            align: 'center',
            width: 50,
            renderCell: (params) => (
                <IconButton aria-label={params.row.id}>
                    <ReadMoreOutlined sx={{ color: 'info.light' }} />
                </IconButton>
            ),
        },
    ]

    const [holdings, setHoldingsResp] = useState<IHoldings>()

    const getCustomerHoldings = useQuery(
        ['getCustomerHoldingsBseCode', currentCustomerId],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getCustomerHoldingsBseCode', {
                    clientCode: currentCustomerId ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                const resData: IHoldings = res?.data.response
                setHoldingsResp(resData)
            },
            onError: (error: AxiosError) => console.log(error),
            enabled: !!currentCustomerId,
        }
    )
    const currentHoldings =
        holdings?.relatedCustomerTransactionsAndHoldings?.find(
            (item) => item.clientCode === currentCustomerId
        )

    const { transactions, userHoldings, holdingSummaryValues } = useMemo(() => {
        let userHoldings: Holding[] = []
        let transactions: AllTransaction[] = []
        let holdingSummaryValues = {
            totalValue: 0,
            investedValue: 0,
            amountChange: 0,
            bseId: '',
            xirr: 0,
        }
        const selfValues = currentHoldings?.customerHoldings?.holdings?.reduce(
            (acc, item) => ({
                totalValue: acc.totalValue + item.currentValue,
                investedValue: acc.investedValue + item.amountInvested,
                amountChange: acc.amountChange + item.oneDayAmountChange,
            }),
            { totalValue: 0, investedValue: 0, amountChange: 0 }
        )
        holdingSummaryValues = {
            totalValue: Number(selfValues?.totalValue?.toFixed(2)) || 0,
            investedValue: Number(selfValues?.investedValue.toFixed(2)) || 0,
            amountChange: Number(selfValues?.amountChange.toFixed(2)) || 0,
            bseId: currentHoldings?.clientCode ?? '',
            xirr:
                Number(
                    currentHoldings?.customerHoldings?.xirrOverAll?.toFixed(2)
                ) || 0,
        }
        transactions = currentHoldings?.allTransactions ?? []
        userHoldings = currentHoldings?.customerHoldings.holdings ?? []

        return {
            holdingSummaryValues,
            transactions: transactions ?? [],
            userHoldings: userHoldings ?? [],
        }
    }, [currentHoldings])

    function extractCustomerNames(
        data: RelatedCustomerTransactionsAndHolding[]
    ) {
        const names: string[] = []

        data.forEach((entry) => {
            if (entry.self && entry.self.customerName) {
                names.push(entry.self.customerName.trim())
            }

            if (entry.jointLifeHolder1 && entry.jointLifeHolder1.customerName) {
                names.push(entry.jointLifeHolder1.customerName.trim())
            }

            if (entry.jointLifeHolder2 && entry.jointLifeHolder2.customerName) {
                names.push(entry.jointLifeHolder2.customerName.trim())
            }
        })

        return names
    }
    const customerNames = extractCustomerNames(
        holdings?.relatedCustomerTransactionsAndHoldings ?? []
    )

    return {
        holdings,
        transactions,
        userHoldings,
        holdingSummaryValues,
        getCustomerHoldings,
        currentCustomerId,
        setCurrentCustomerId,
        customerNames,
        getAgentMFHoldings,
        agentMFHoldings,
        portfolioTableColumns,
    }
}
