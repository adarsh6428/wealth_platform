import FilterListIcon from '@mui/icons-material/FilterList'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import {
    Box,
    Button,
    Chip,
    Container,
    Divider,
    IconButton,
    Menu,
    MenuItem,
    OutlinedInput,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import {
    DataGrid,
    GridColDef,
    GridRowParams,
    GridRowSelectionModel,
} from '@mui/x-data-grid'
import { SetStateAction, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { hiringAgentData } from '../../hiring.constants'

export const MyAgents = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const [searchValue, setSearchValue] = useState<string>('')
    const [currentHiringActiveChip, setCurrentHiringActiveChip] =
        useState<string>('Active')
    const [rowSelectionModel, setRowSelectionModel] =
        useState<GridRowSelectionModel>([])

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        navigate(`/agent-manager/my-agents/agent-profile?agentId=${rowData.id}`)
    }

    const [currentActiveMenu, setCurrentActiveMenu] =
        useState<null | HTMLDivElement>(null)
    const [activeMenuProp, setActiveMenuProp] = useState({
        isActive: false,
        id: '0',
    })

    const handleMenuClick = (
        event: React.MouseEvent<HTMLButtonElement>,
        id: string
    ) => {
        setCurrentActiveMenu(event.target as HTMLDivElement | null)
        setActiveMenuProp({
            isActive: !activeMenuProp.isActive,
            id,
        })
    }

    const handleClose = () => {
        setActiveMenuProp({
            isActive: false,
            id: '0',
        })
        setCurrentActiveMenu(null)
    }

    const handleCurrentActiveTab = (value: string) => {
        setCurrentHiringActiveChip(value)
    }

    const [dataActiveCategory, setDataActiveCategory] = useState(
        hiringAgentData.filter((agent) => agent.isMailSent === true)
    )

    const [dataArchiveCategory, setDataArchiveCategory] = useState(
        hiringAgentData.filter((agent) => agent.isMailSent === false)
    )

    const moveAgentToArchive = (agentIds: number[]) => {
        const updatedActiveCategory = dataActiveCategory.filter(
            (agent) => !agentIds.includes(agent.id)
        )

        const movedAgents = dataActiveCategory.filter((agent) =>
            agentIds.includes(agent.id)
        )

        setDataActiveCategory(updatedActiveCategory)
        setDataArchiveCategory([...dataArchiveCategory, ...movedAgents])

        setRowSelectionModel([])
    }

    const agentTableColumns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
            minWidth: 180,
            renderCell: (params) => (
                <Stack>
                    <Typography className="name">{params.row.name}</Typography>
                    <Typography className="user-id">
                        {params.row.phone}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'status',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'role',
            headerName: 'Role',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'confidenceScore',
            headerName: 'Confidence Score',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'isMailSent',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
            align: 'right',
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
                <>
                    <IconButton
                        onClick={(event) => {
                            event.stopPropagation()
                            handleMenuClick(event, params.row.id)
                        }}
                    >
                        <MoreVertIcon />
                    </IconButton>
                    <Menu
                        id={`menu-${params.row.id}`}
                        anchorEl={currentActiveMenu}
                        open={activeMenuProp.id === params.row.id}
                        className="menu-options"
                        onClose={handleClose}
                    >
                        <MenuItem
                            className="menu-item"
                            onClick={() => moveAgentToArchive([params.row.id])}
                        >
                            Archive
                        </MenuItem>
                        <MenuItem className="menu-item" onClick={handleClose}>
                            Assign to else
                        </MenuItem>
                    </Menu>
                </>
            ),
        },
    ]

    return (
        <AgentListStyles>
            <Container>
                {rowSelectionModel.length === 0 ? (
                    <Stack className="chip-filter-container">
                        <Stack className="chip-container">
                            <Chip
                                label={`Active (${dataActiveCategory.length})`}
                                className={`chip-item ${
                                    currentHiringActiveChip === 'Active'
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() => handleCurrentActiveTab('Active')}
                            />
                            <Chip
                                label={`Archived (${
                                    hiringAgentData.length -
                                    dataActiveCategory.length
                                })`}
                                className={`chip-item ${
                                    currentHiringActiveChip === 'Archived'
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() =>
                                    handleCurrentActiveTab('Archived')
                                }
                            />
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
                ) : (
                    <Stack className="selected-items-container">
                        <Typography className="title-text">
                            {rowSelectionModel.length} selected
                        </Typography>
                        <Typography>Available Options:</Typography>
                        <Stack className="selected-items-btns">
                            <Button
                                className="selected-items-btn"
                                variant="text"
                                disableRipple
                                onClick={() =>
                                    moveAgentToArchive(
                                        rowSelectionModel.map((id) =>
                                            Number(id)
                                        )
                                    )
                                }
                            >
                                ARCHIVE
                            </Button>
                            <Divider
                                sx={{ background: theme.palette.divider }}
                                variant="middle"
                                orientation="vertical"
                                flexItem
                            />
                            <Button
                                className="selected-items-btn"
                                variant="text"
                                disableRipple
                            >
                                Assign To Else
                            </Button>
                        </Stack>
                    </Stack>
                )}

                <Box className="hiring-agent-table-data">
                    {currentHiringActiveChip === 'Active' ? (
                        <DataGrid
                            rows={dataActiveCategory}
                            columns={agentTableColumns}
                            className="hiring-data-table"
                            disableVirtualization
                            pageSizeOptions={[100]}
                            rowHeight={68}
                            rowSelectionModel={rowSelectionModel}
                            onRowClick={(rowData) => handleRowClick(rowData)}
                            onRowSelectionModelChange={(
                                newRowSelectionModel
                            ) => {
                                setRowSelectionModel(newRowSelectionModel)
                            }}
                            checkboxSelection
                            disableRowSelectionOnClick
                        />
                    ) : (
                        <DataGrid
                            rows={dataArchiveCategory}
                            columns={agentTableColumns}
                            className="hiring-data-table"
                            disableVirtualization
                            pageSizeOptions={[100]}
                            rowHeight={68}
                            rowSelectionModel={rowSelectionModel}
                            onRowSelectionModelChange={(
                                newRowSelectionModel
                            ) => {
                                setRowSelectionModel(newRowSelectionModel)
                            }}
                            disableRowSelectionOnClick
                        />
                    )}
                </Box>
            </Container>
        </AgentListStyles>
    )
}

const AgentListStyles = styled(Box)(({ theme }) => ({
    '.chip-filter-container': {
        flexDirection: 'column',
        justifyContent: 'space-between',
        marginTop: theme.spacing(2),
        gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
        },
    },
    '.chip-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        overflow: 'auto',
        '& .chip-item': {
            padding: theme.spacing(1.5),
            background: theme.palette.background.paper,
            '&.active': {
                background: theme.palette.info.main,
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
            marginTop: theme.spacing(0.5),
            marginBottom: theme.spacing(0.5),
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
    '.selected-items-container': {
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(3),
        flexDirection: 'row',
        gap: theme.spacing(3),
        '& .title-text': {
            fontWeight: 700,
        },
        '.selected-items-btns': {
            flexDirection: 'row',
            gap: theme.spacing(2),
            '.selected-items-btn': {
                padding: 0,
                lineHeight: 1,
            },
        },
    },
}))
