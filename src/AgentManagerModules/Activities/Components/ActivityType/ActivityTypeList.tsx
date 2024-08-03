import { MoreVert, SearchOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    CircularProgress,
    Container,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import {
    DataGrid,
    GridColDef,
    GridRowParams,
    GridRowSelectionModel,
} from '@mui/x-data-grid'
import { SetStateAction, useEffect, useState } from 'react'
import { useAgentManagerContext } from 'src/providers'
import { ActivityDrawer, useAgentActivityTypeData } from '../..'
import { PriorityIcons } from '../Common'

export const ActivityTypeList = () => {
    const theme = useTheme()
    // const [currentActivityActiveChip, setCurrentActivityActiveChip] =
    //     useState<string>('ACTV')
    const [rowSelectionModel, setRowSelectionModel] =
        useState<GridRowSelectionModel>([])
    const [isActivityOpenSection, setIsActivityOpenSection] = useState<
        'agent' | 'client' | 'activity'
    >('agent')
    const [searchValue, setSearchValue] = useState<string>('')

    const [activityDrawerOpen, setActivityDrawerOpen] = useState<boolean>(false)

    const { activityShow, setSelectedActivityName } = useAgentManagerContext()
    const { activityTypeList, getAgentActivityTypeData } =
        useAgentActivityTypeData()

    const handleDiscardSelection = () => {
        setRowSelectionModel([])
    }

    // const handleCurrentActiveTab = (value: string) => {
    //     setCurrentActivityActiveChip(value)
    // }

    const handleIsActivityOpen = (val: 'agent' | 'client' | 'activity') => {
        setIsActivityOpenSection(val)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        handleActivityDrawer()
        setSelectedActivityName(rowData.row.activityName)
    }

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleActivityDrawer = () => {
        setActivityDrawerOpen(!activityDrawerOpen)
        setIsActivityOpenSection('agent')
    }

    const searchFilterActivityList = activityTypeList.filter((activity) =>
        activity.activityDesc.toLowerCase().includes(searchValue.toLowerCase())
    )

    const activityTableColumns: GridColDef[] = [
        {
            field: 'activityDesc',
            headerName: 'Activity Type',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 220,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'priority',
            headerName: 'Priority',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 140,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => <PriorityIcons val={params.row.priority} />,
        },
        {
            field: 'activityCount',
            headerName: 'Activity Count',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 140,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'activityClosed',
            headerName: 'Activity Closed',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 140,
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
                <IconButton
                    onClick={(event) => {
                        event.stopPropagation()
                    }}
                    aria-label="Options"
                >
                    <MoreVert />
                </IconButton>
            ),
        },
    ]

    useEffect(() => {
        setSearchValue('')
    }, [activityShow])

    return (
        <Container>
            {rowSelectionModel.length === 0 ? (
                <Stack className="chip-filter-container">
                    {/* <Stack className="chip-container">
                        <Chip
                            label="Live"
                            className={`chip-item ${
                                currentActivityActiveChip === 'ACTV'
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() => handleCurrentActiveTab('ACTV')}
                        />
                        <Chip
                            label="In Approval"
                            className={`chip-item ${
                                currentActivityActiveChip === 'INAP'
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() => handleCurrentActiveTab('INAP')}
                        />
                        <Chip
                            label="Archived"
                            className={`chip-item ${
                                currentActivityActiveChip === 'ARCH'
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() => handleCurrentActiveTab('ARCH')}
                        />
                        <Divider
                            flexItem
                            orientation="vertical"
                            variant="middle"
                        />
                        <Chip
                            label="Due Today"
                            className={`chip-item ${
                                currentActivityActiveChip === 'DUET'
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() => handleCurrentActiveTab('DUET')}
                        />
                        <Chip
                            label="Expired"
                            className={`chip-item ${
                                currentActivityActiveChip === 'EXPY'
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() => handleCurrentActiveTab('EXPY')}
                        />
                    </Stack> */}
                    <Box />

                    <Stack className="filter-search-container">
                        <OutlinedInput
                            type="text"
                            placeholder="search"
                            className="search-item"
                            value={searchValue}
                            onChange={handleSearchValue}
                            endAdornment={
                                <IconButton aria-label="Search Button">
                                    <SearchOutlined />
                                </IconButton>
                            }
                            inputProps={{
                                'aria-label': 'Search Input',
                            }}
                        />
                    </Stack>
                </Stack>
            ) : (
                <Stack className="selected-items-container">
                    <Stack className="selected-items-btns">
                        <Typography variant="button">
                            {rowSelectionModel.length} selected
                        </Typography>
                        <Typography variant="body1">
                            Available Options:
                        </Typography>
                        <Stack className="selected-items-btns">
                            <Button
                                className="selected-items-btn"
                                variant="text"
                                disableRipple
                            >
                                SEND REMINDER
                            </Button>
                        </Stack>
                    </Stack>
                    <Box className="selected-items-btns">
                        <Button
                            variant="text"
                            className="selected-items-btn"
                            disableRipple
                            onClick={handleDiscardSelection}
                        >
                            Discard Selection
                        </Button>
                    </Box>
                </Stack>
            )}

            {getAgentActivityTypeData.isLoading ? (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        my: 4,
                    }}
                >
                    <CircularProgress
                        sx={{
                            color: theme.palette.common.white,
                        }}
                    />
                </Box>
            ) : (
                <Box className="hiring-agent-table-data" sx={{ mb: 2 }}>
                    <DataGrid
                        rows={searchFilterActivityList}
                        columns={activityTableColumns}
                        className="hiring-data-table"
                        disableVirtualization
                        pageSizeOptions={[100]}
                        rowHeight={58}
                        rowSelectionModel={rowSelectionModel}
                        onRowSelectionModelChange={(newRowSelectionModel) => {
                            setRowSelectionModel(newRowSelectionModel)
                        }}
                        onRowClick={handleRowClick}
                        checkboxSelection
                        disableRowSelectionOnClick
                        hideFooter
                    />
                </Box>
            )}

            <ActivityDrawer
                activityDrawerOpen={activityDrawerOpen}
                handleActivityDrawer={handleActivityDrawer}
                isActivityOpenSection={isActivityOpenSection}
                handleIsActivityOpen={handleIsActivityOpen}
            />
        </Container>
    )
}
