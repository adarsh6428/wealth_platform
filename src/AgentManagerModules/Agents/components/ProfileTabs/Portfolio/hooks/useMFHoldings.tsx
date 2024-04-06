import { ReadMoreOutlined } from '@mui/icons-material'
import { IconButton, Stack, Typography } from '@mui/material'
import { GridColDef } from '@mui/x-data-grid/models/colDef/gridColDef'
import { AxiosError, AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    AllTransaction,
    Holding,
    IHoldings,
    RelatedCustomerTransactionsAndHolding,
} from 'src/utilities'

interface IMfHoldings {
    clientCode: string
    currentvalue: number
    fullname: string
    investingFor: string
    return: number
    transactionCount: number
    xirr: number
}

export const useMFHoldings = () => {
    const [searchParams] = useSearchParams()
    const [agentMFHoldings, setAgentMFHoldings] = useState<IMfHoldings[]>([])
    const [currentCustomerNames, setCurrentCustomerNames] = useState<string>('')
    const [currentCustomerId, setCurrentCustomerId] = useState<string>('')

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
            flex: 4,
            headerClassName: 'hiring-table-header',
            minWidth: 180,
            renderCell: (params) => (
                <Stack>
                    <Typography variant="h6">{params.row.fullname}</Typography>
                    <Typography variant="body2" className="user-id">
                        {params.row.clientCode} | {params.row.investingFor}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'transactionCount',
            headerName: 'Transactions In Progress',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            minWidth: 180,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'currentvalue',
            headerName: 'Total Value',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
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
            flex: 4,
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
                <Typography variant="body2">{`${params.row.xirr}%`}</Typography>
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
            renderCell: () => (
                <IconButton>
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
                // console.log(res.data)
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
    // console.log(currentCustomerId)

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

    console.log(customerNames)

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
