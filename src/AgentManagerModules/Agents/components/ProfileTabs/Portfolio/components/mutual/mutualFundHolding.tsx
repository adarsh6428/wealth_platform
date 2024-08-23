import { Box, Stack, Typography } from '@mui/material'
import { DataGrid, GridRowParams } from '@mui/x-data-grid'
import { useState } from 'react'
import { IMfHoldings } from 'src/utilities'
import { MFHoldingDrawer } from '.'
import { useMFHoldings } from '../../hooks'

export const MutualFundHoldings = ({
    searchValue,
}: {
    searchValue: string
}) => {
    const [isMFHoldingDrawerOpen, setIsMFHoldingDrawerOpen] =
        useState<boolean>(false)

    const {
        agentMFHoldings,
        portfolioTableColumns,
        setCurrentCustomerId,
        transactions,
        userHoldings,
        holdingSummaryValues,
        customerNames,
    } = useMFHoldings()

    const handleRowClick = (rowData: GridRowParams) => {
        setCurrentCustomerId(rowData.row.clientCode)
        setIsMFHoldingDrawerOpen(true)
    }

    const filterMFAgentData = agentMFHoldings.filter((holding) =>
        holding.fullname.toLowerCase().includes(searchValue.toLowerCase())
    )

    const aggregateDataByClientCode = (data: IMfHoldings[]) => {
        const map = new Map()

        data.forEach((item) => {
            const {
                clientCode,
                overAllXirr,
                currentvalue,
                transactionCount,
                return: returnValue,
                fullname,
                investingFor,
                jointLife1CustomerName,
                jointLife2CustomerName,
                minorCustomerName,
            } = item

            if (!map.has(clientCode)) {
                map.set(clientCode, {
                    fullname,
                    clientCode,
                    investingFor,
                    transactionCount: 0,
                    currentvalue: 0,
                    return: 0,
                    overAllXirr,
                    jointLife1CustomerName,
                    jointLife2CustomerName,
                    minorCustomerName,
                })
            }

            const record = map.get(clientCode)
            record.transactionCount += transactionCount
            record.currentvalue += currentvalue
            record.return += returnValue

            map.set(clientCode, record)
        })

        return Array.from(map.values())
    }

    const aggregatedData = aggregateDataByClientCode(filterMFAgentData)

    const agentMFTotalHoldings = agentMFHoldings
        .reduce((sum, item) => sum + item.currentvalue, 0)
        .toFixed(2)
    const numberAgentMFTotalHoldings = parseFloat(agentMFTotalHoldings)

    return (
        <>
            <Stack className="sales-info-container">
                <Stack className="sales-info">
                    <Typography variant="body2">Total Value</Typography>
                    <Typography variant="h6">
                        {numberAgentMFTotalHoldings < 0
                            ? `- ₹${Math.abs(numberAgentMFTotalHoldings).toLocaleString('en-IN')}`
                            : numberAgentMFTotalHoldings.toLocaleString(
                                  'en-IN'
                              )}
                    </Typography>
                </Stack>
            </Stack>
            <Box className="hiring-agent-table-data">
                <DataGrid
                    // rows={mfHoldings}
                    // getRowId={(row) => row.customerId}
                    rows={aggregatedData}
                    getRowId={(row) => row.clientCode}
                    columns={portfolioTableColumns}
                    className="hiring-data-table"
                    rowHeight={68}
                    onRowClick={handleRowClick}
                    disableVirtualization
                    pageSizeOptions={[100]}
                    disableRowSelectionOnClick
                />
            </Box>

            <MFHoldingDrawer
                isMFHoldingDrawerOpen={isMFHoldingDrawerOpen}
                setIsMFHoldingDrawerOpen={setIsMFHoldingDrawerOpen}
                transactions={transactions}
                userHoldings={userHoldings}
                holdingSummaryValues={holdingSummaryValues}
                customerNames={customerNames}
            />
        </>
    )
}
