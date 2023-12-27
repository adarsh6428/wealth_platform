import FilterListIcon from '@mui/icons-material/FilterList'
import ReadMoreOutlinedIcon from '@mui/icons-material/ReadMoreOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import {
    Box,
    Chip,
    Container,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { DataGrid, GridColDef, GridRowParams } from '@mui/x-data-grid'
import { SetStateAction, useState } from 'react'
import { PortfolioDetailsDrawer } from '.'
import { PortfolioContentData } from '../portfolio.constants'

type StatusColors = {
    Active: string
    Inactive: string
}

const chipStatusColors: StatusColors = {
    Active: '#355323',
    Inactive: '#671A1A',
}

export const Portfolio = () => {
    const [searchValue, setSearchValue] = useState<string>('')
    const [currentActiveDrawerValue, setCurrentActiveDrawerValue] =
        useState<number>(0)

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const [portfolioDetailsOpen, setPortfolioDetailsOpen] =
        useState<boolean>(false)

    const handlePortfolioDetailsDrawer = () => [
        setPortfolioDetailsOpen(!portfolioDetailsOpen),
    ]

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
                    <Typography className="name">
                        {params.row.planName}
                    </Typography>
                    <Typography className="user-id">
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
                    <Typography className="name">
                        {params.row.policyType}
                    </Typography>
                    <Typography className="user-id">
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
            headerName: 'soldOn',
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
                <IconButton>
                    <ReadMoreOutlinedIcon />
                </IconButton>
            ),
        },
    ]

    const portfolioInfo = PortfolioContentData.filter(
        (item) => item.id === currentActiveDrawerValue
    )[0]

    const handleRowClick = (insuranceData: GridRowParams) => {
        setCurrentActiveDrawerValue(Number(insuranceData.id))
        handlePortfolioDetailsDrawer()
    }

    const portfolioTabs = [
        'Life',
        'Health',
        'Motor',
        'Mutual Funds',
        'Fixed Deposit',
    ]
    const RenderChips = () =>
        portfolioTabs.map((tabItem) => (
            <Chip label={tabItem} key={tabItem} className="chip-item" />
        ))
    return (
        <PortfolioTabStyle>
            <Container>
                <Stack className="chip-filter-container">
                    <Stack className="chip-container">
                        <RenderChips />
                    </Stack>

                    <Stack className="filter-search-container">
                        <Chip
                            label="Filters"
                            icon={<FilterListIcon />}
                            className="filter-chip-item"
                        />

                        <OutlinedInput
                            type="text"
                            placeholder="search"
                            className="search-item"
                            value={searchValue}
                            onChange={handleSearchValue}
                            endAdornment={
                                <IconButton>
                                    <SearchOutlinedIcon />
                                </IconButton>
                            }
                        />
                    </Stack>
                </Stack>

                <Stack className="sales-info-container">
                    <Stack className="sales-info">
                        <Typography className="title-text">
                            New Sales
                        </Typography>
                        <Typography className="text-value">₹13,150</Typography>
                    </Stack>
                    <Stack className="sales-info">
                        <Typography className="title-text">Renewals</Typography>
                        <Typography className="text-value">₹13,150</Typography>
                    </Stack>
                    <Stack className="sales-info">
                        <Typography className="title-text">
                            Total Sales
                        </Typography>
                        <Typography className="text-value">₹13,150</Typography>
                    </Stack>
                </Stack>

                <Box className="hiring-agent-table-data">
                    <DataGrid
                        rows={PortfolioContentData}
                        columns={portfolioTableColumns}
                        className="hiring-data-table"
                        rowHeight={68}
                        onRowClick={(rowData) => handleRowClick(rowData)}
                        disableVirtualization
                        pageSizeOptions={[25]}
                        disableRowSelectionOnClick
                    />
                </Box>

                <PortfolioDetailsDrawer
                    portfolioDetailsOpen={portfolioDetailsOpen}
                    handlePortfolioDetailsDrawer={handlePortfolioDetailsDrawer}
                    portfolioInfo={portfolioInfo}
                />
            </Container>
        </PortfolioTabStyle>
    )
}

const PortfolioTabStyle = styled(Box)(({ theme }) => ({
    '.chip-filter-container': {
        flexDirection: 'column',
        justifyContent: 'space-between',
        marginTop: theme.spacing(2),
        gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
        },
        '.chip-container': {
            flexDirection: 'row',
            gap: theme.spacing(2),
            overflow: 'auto',
            '& .chip-item': {
                background: theme.palette.background.paper,
            },
        },
    },
    '.filter-search-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
    },
    '.filter-chip-item': {
        background: theme.palette.background.paper,
        color: '#1CC7F4',
        '& .MuiChip-icon': {
            color: '#1CC7F4',
        },
    },
    '.search-item': {
        background: theme.palette.background.paper,
        borderRadius: theme.spacing(2),
        '& input': {
            padding: 0,
            paddingRight: theme.spacing(0.5),
            paddingLeft: theme.spacing(1.5),
            fontSize: '11px',
        },
        '& button': {
            padding: theme.spacing(0.5),
        },
    },
    '.sales-info-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        marginTop: theme.spacing(2),
        '& .sales-info': {
            flex: 1,
            padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderRadius: theme.spacing(1.6),
            background: '#1B4753',
            '& .title-text': {
                fontSize: '14px',
            },
            '& .text-value': {
                fontWeight: 700,
            },
        },
    },
    '.hiring-agent-table-data': {
        marginTop: theme.spacing(2),
        width: '100%',
    },
    '.hiring-data-table': {
        border: 0,
        height: 'auto',
        borderColor: 'unset',
        '& .MuiDataGrid-row ': {
            background: `${theme.palette.background.paper} !important`,
            marginTop: theme.spacing(0.4),
            marginBottom: theme.spacing(0.4),
            border: 0,
            borderRadius: theme.spacing(2),
            '& .name': {
                fontSize: '15px',
                fontWeight: 700,
            },
            '& .user-id': {
                fontSize: '14px',
                color: theme.palette.common.white,
                opacity: '0.4',
            },
        },

        '& .MuiDataGrid-row:hover': {
            background: '#003A4A',
        },
        '& .MuiDataGrid-cell': {
            border: 0,
            padding: '0 16px',
        },
        '& .MuiDataGrid-cell:focus': {
            outline: 'none',
        },
        '.MuiDataGrid-columnHeaders': {
            background: theme.palette.background.paper,
            border: 0,
            borderRadius: theme.spacing(2),
            marginBottom: theme.spacing(0.5),
        },
        '.MuiDataGrid-virtualScrollerRenderZone': {
            position: 'static',
        },
        '.MuiDataGrid-virtualScrollerContent': {
            height: 'auto !important',
        },
        '& .menu-options': {},
    },
}))
