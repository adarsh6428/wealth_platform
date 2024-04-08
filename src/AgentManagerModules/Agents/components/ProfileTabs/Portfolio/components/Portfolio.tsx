import { SearchOutlined } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    IconButton,
    OutlinedInput,
    Stack,
    Tab,
    styled,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { MutualFundHoldings } from './mutual'

export const ProfilePortfolio = () => {
    const [searchValue, setSearchValue] = useState<string>('')

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const tabsData = [
        {
            id: 1,
            name: 'Life',
            isDisabled: true,
        },
        {
            id: 2,
            name: 'Health',
            isDisabled: true,
        },
        {
            id: 3,
            name: 'Motor',
            isDisabled: true,
        },
        {
            id: 4,
            name: 'Mutual Funds',
            isDisabled: false,
        },
        {
            id: 5,
            name: 'Fixed Deposits',
            isDisabled: true,
        },
    ]

    const [currentTab, setCurrentTab] = useState<string>('Mutual Funds')

    return (
        <PortfolioTabStyle>
            <TabContext value={currentTab}>
                <Stack className="chip-filter-container">
                    <TabList
                        textColor="secondary"
                        onChange={(_, newValue) => setCurrentTab(newValue)}
                        TabIndicatorProps={{
                            sx: {
                                display: 'none',
                            },
                        }}
                        sx={{
                            '.MuiTabs-flexContainer': {
                                gap: 2,
                                overflowX: 'auto',
                                scrollbarWidth: 'none',
                                '::-webkit-scrollbar': {
                                    display: 'none',
                                },
                                '-ms-overflow-style': 'none',
                                'scrollbar-width': 'none',
                            },

                            '.MuiTab-root': {
                                textTransform: 'inherit',
                                fontSize: 14,
                                fontWeight: 700,
                                borderRadius: 10,
                                color: 'common.white',
                                padding: '8px 20px',
                                minHeight: '32px',
                            },
                        }}
                    >
                        {tabsData.map((tab) => (
                            <Tab
                                key={tab.id}
                                sx={{
                                    backgroundColor:
                                        currentTab === tab.name
                                            ? 'info.main'
                                            : 'primary.dark',
                                    '& .MuiTab-root': {
                                        fontWeight: 400,
                                    },
                                }}
                                label={tab.name}
                                value={tab.name}
                                disabled={tab.isDisabled}
                            />
                        ))}
                    </TabList>

                    <Stack className="filter-search-container">
                        <OutlinedInput
                            type="text"
                            placeholder="search"
                            className="search-item"
                            value={searchValue}
                            onChange={handleSearchValue}
                            endAdornment={
                                <IconButton>
                                    <SearchOutlined />
                                </IconButton>
                            }
                        />
                    </Stack>
                </Stack>
                {/* <TabPanel value="Life" sx={{ p: 0 }}>
                    <LifeHoldings />
                </TabPanel> */}
                <TabPanel value="Mutual Funds" sx={{ p: 0 }}>
                    <MutualFundHoldings searchValue={searchValue} />
                </TabPanel>
            </TabContext>
        </PortfolioTabStyle>
    )
}

const PortfolioTabStyle = styled(Box)(({ theme }) => ({
    '.chip-filter-container': {
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
        },
    },
    '.filter-search-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
    },
    '.filter-chip-item': {
        background: theme.palette.background.paper,
        color: theme.palette.common.lightThemeBlue,
        '& .MuiChip-icon': {
            color: theme.palette.common.lightThemeBlue,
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
        overflow: 'auto',
        '& .sales-info': {
            flex: 1,
            padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderRadius: theme.spacing(1.6),
            background: theme.palette.primary.dark,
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
                color: theme.palette.common.white,
                opacity: '0.4',
            },
        },

        '& .MuiDataGrid-row:hover': {
            background: theme.palette.common.darkBlue,
        },
        '& .MuiDataGrid-cell': {
            border: 0,
            padding: '0 16px',
            letterSpacing: '5px',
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
    },
}))
