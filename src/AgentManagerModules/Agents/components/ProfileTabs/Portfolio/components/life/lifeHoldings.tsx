import { ReadMoreOutlined } from '@mui/icons-material'
import { Box, Chip, IconButton, Stack, Typography } from '@mui/material'
import { DataGrid, GridColDef, GridRowParams } from '@mui/x-data-grid'
import { useState } from 'react'
import { PortfolioContentData, PortfolioDetailsDrawer } from '.'

type StatusColors = {
    Active: string
    Inactive: string
}

const chipStatusColors: StatusColors = {
    Active: '#355323',
    Inactive: '#671A1A',
}
export const LifeHoldings = () => {
    const [currentActiveDrawerValue, setCurrentActiveDrawerValue] =
        useState<number>(0)
    const [portfolioDetailsOpen, setPortfolioDetailsOpen] =
        useState<boolean>(false)

    const handleRowClick = (insuranceData: GridRowParams) => {
        setCurrentActiveDrawerValue(Number(insuranceData.id))
        handlePortfolioDetailsDrawer()
    }

    const handlePortfolioDetailsDrawer = () => {
        setPortfolioDetailsOpen(!portfolioDetailsOpen)
    }

    const portfolioInfo = PortfolioContentData.filter(
        (item) => item.id === currentActiveDrawerValue
    )[0]

    const portfolioTableColumns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Plan Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
            minWidth: 180,
            renderCell: (params) => (
                <Stack>
                    <Typography variant="h6">{params.row.planName}</Typography>
                    <Typography variant="body2" className="user-id">
                        {params.row.planCompany}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'type',
            headerName: 'Type & Subtype',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 100,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Stack>
                    <Typography variant="h6">
                        {params.row.policyType}
                    </Typography>
                    <Typography variant="body2" className="user-id">
                        {params.row.policySubType}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'customerName',
            headerName: 'Customer',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'status',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            flex: 1,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    sx={{
                        background:
                            chipStatusColors[
                                params.value as keyof StatusColors
                            ] || null,
                    }}
                />
            ),
        },
        {
            field: 'soldOn',
            headerName: 'Sold On',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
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
                <IconButton aria-label="Options">
                    <ReadMoreOutlined />
                </IconButton>
            ),
        },
    ]
    return (
        <>
            <Stack className="sales-info-container">
                <Stack className="sales-info">
                    <Typography variant="body2">New Sales</Typography>
                    <Typography variant="h6">₹13,150</Typography>
                </Stack>
                <Stack className="sales-info">
                    <Typography variant="body2">Renewals</Typography>
                    <Typography variant="h6">₹13,150</Typography>
                </Stack>
                <Stack className="sales-info">
                    <Typography variant="body2">Total Sales</Typography>
                    <Typography variant="h6">₹13,150</Typography>
                </Stack>
            </Stack>

            <Box className="hiring-agent-table-data">
                <DataGrid
                    rows={PortfolioContentData}
                    columns={portfolioTableColumns}
                    className="hiring-data-table"
                    rowHeight={68}
                    onRowClick={handleRowClick}
                    disableVirtualization
                    pageSizeOptions={[100]}
                    disableRowSelectionOnClick
                />
            </Box>

            <PortfolioDetailsDrawer
                portfolioDetailsOpen={portfolioDetailsOpen}
                handlePortfolioDetailsDrawer={handlePortfolioDetailsDrawer}
                portfolioInfo={portfolioInfo}
            />
        </>
    )
}
