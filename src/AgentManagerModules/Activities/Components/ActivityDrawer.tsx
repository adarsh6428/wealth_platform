import {
    ArrowForwardOutlined,
    Close,
    East,
    MoreVert,
    SearchOutlined,
    West,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemText,
    OutlinedInput,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { DataGrid, GridColDef, GridRowParams } from '@mui/x-data-grid'
import { SetStateAction, useState } from 'react'
import { PerformanceProgress } from 'src/components'
import { useAgentManagerContext } from 'src/providers'
import { IActivitySidebar, PriorityIcons, useAgentActivityTypeData } from '..'
import { assigneeActivityList } from './Activity.constant'

interface IActivityDrawerProps {
    activityDrawerOpen: boolean
    handleActivityDrawer: () => void
    isActivityDetailsOpen: boolean
    handleIsActivityDetailsOpen: () => void
}

type StatusColors = {
    open: string
    pending: string
    closed: string
}

const chipStatusColors: StatusColors = {
    open: '#671A1A',
    pending: '#846C17',
    closed: '#45716B',
}

export const ActivityDrawer: React.FC<IActivityDrawerProps> = ({
    activityDrawerOpen,
    handleActivityDrawer,
    isActivityDetailsOpen,
    handleIsActivityDetailsOpen,
}) => {
    const theme = useTheme()
    const [activeAssigneeTab, setActiveAssigneeTab] = useState<string>('All')
    const [searchValue, setSearchValue] = useState('')
    const [activityDetailsInfo, setActivityDetailsInfo] = useState<number>(0)
    const [activityComment, setActivityComment] = useState<string>('')
    const [isTakeActionDialogOpen, setIsTakeActionDialogOpen] =
        useState<boolean>(false)

    const {
        activityTypeList,
        activitySideBarDetails,
        getAgentActivityTypeSidebarData,
    } = useAgentActivityTypeData()

    const { selectedActivityName } = useAgentManagerContext()

    const handleIsTakeActionDialogOpen = () => {
        setIsTakeActionDialogOpen(!isTakeActionDialogOpen)
    }

    const handleActiveAssigeeTab = (value: string) => {
        setActiveAssigneeTab(value)
    }

    const handleActivityComment = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setActivityComment(event.target.value)
    }

    const circularProgressColors: [string, string, string] = [
        theme.palette.common.lightThemeBlue ?? '',
        theme.palette.common.lightThemeBlue ?? '',
        theme.palette.common.lightThemeBlue ?? '',
    ]

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        setActivityDetailsInfo(rowData.row.id)
        handleIsActivityDetailsOpen()
    }

    interface ReducedTask {
        assignedName: string
        totalTasks: number
        id: string
    }

    const reduceTasks = (data: IActivitySidebar[]): ReducedTask[] => {
        const reducedData: Record<
            string,
            { id: string; activityName: string; count: number }
        > = {}

        data.forEach((task) => {
            const { id, assignedName, activityName } = task
            if (activityName === selectedActivityName) {
                if (!reducedData[assignedName]) {
                    reducedData[assignedName] = { id, activityName, count: 0 }
                }
                reducedData[assignedName].count += 1
            }
        })

        const result: ReducedTask[] = Object.entries(reducedData).map(
            ([assignedName, { id, activityName, count }]) => ({
                id,
                activityName,
                assignedName,
                totalTasks: count,
            })
        )

        return result
    }

    const searchFilterActivityList = reduceTasks(activitySideBarDetails).filter(
        (activity) =>
            activity.assignedName
                .toLowerCase()
                .includes(searchValue.toLowerCase())
    )

    const assigneeTableColumns: GridColDef[] = [
        {
            field: 'assignedName',
            headerName: 'Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'totalTasks',
            headerName: 'tasks',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'status',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
            renderCell: () => (
                <Chip
                    label="Open"
                    sx={{
                        background: '#671A1A',
                    }}
                />
            ),
        },
        {
            field: 'options',
            headerName: '',
            sortable: true,
            disableColumnMenu: true,
            headerClassName: 'hiring-table-header',
            align: 'center',
            width: 50,
            renderCell: () => (
                <IconButton
                    onClick={(event) => {
                        event.stopPropagation()
                    }}
                >
                    <East sx={{ color: theme.palette.common.lightThemeBlue }} />
                </IconButton>
            ),
        },
    ]

    const currentActivityObject = activityTypeList.find(
        (activity) => activity.activityName === selectedActivityName
    )

    return (
        <Drawer
            open={activityDrawerOpen}
            onClose={handleActivityDrawer}
            anchor="right"
            PaperProps={{
                sx: {
                    background: theme.palette.common.black,
                    width: '100%',
                    maxWidth: '520px',
                },
            }}
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            <ActivityDrawerStyle>
                <DialogTitle>
                    <Stack className="content-between">
                        <Stack flexDirection="row" alignItems="center" gap={1}>
                            {isActivityDetailsOpen && (
                                <IconButton
                                    onClick={handleIsActivityDetailsOpen}
                                >
                                    <West />
                                </IconButton>
                            )}
                            <Typography variant="h6">
                                Managed Activity&apos;s Details
                            </Typography>
                        </Stack>
                        <IconButton
                            onClick={handleActivityDrawer}
                            disableRipple
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <Divider />

                {!isActivityDetailsOpen && (
                    <DialogContent>
                        <Stack className="content-between">
                            <Stack gap={2}>
                                <Typography variant="h3">
                                    {currentActivityObject?.activityDesc}
                                </Typography>
                                <Stack
                                    flexDirection="row"
                                    gap={2}
                                    alignItems="flex-start"
                                >
                                    <PriorityIcons
                                        val={
                                            currentActivityObject?.priority ??
                                            ''
                                        }
                                    />
                                    <Stack
                                        flexDirection="row"
                                        gap={1}
                                        alignItems="center"
                                    >
                                        <Typography variant="body2">
                                            23rd Nov, 23
                                        </Typography>
                                        <ArrowForwardOutlined />
                                        <Typography variant="body2">
                                            30th Nov, 23
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Stack>
                            <PerformanceProgress
                                progressValue={
                                    currentActivityObject?.activityClosed ?? 0
                                }
                                maxValue={
                                    currentActivityObject?.activityCount ?? 0
                                }
                                isBlock
                                background={theme.palette.grey[300]}
                                colors={circularProgressColors}
                                size={80}
                                showPercentage
                            />
                        </Stack>

                        <Stack className="chip-container">
                            <Chip
                                label="All"
                                className={`chip-item ${
                                    activeAssigneeTab === 'All' ? 'active' : ''
                                }`}
                                onClick={() => handleActiveAssigeeTab('All')}
                            />
                            <Chip
                                label="Open"
                                className={`chip-item ${
                                    activeAssigneeTab === 'OPEN' ? 'active' : ''
                                }`}
                                onClick={() => handleActiveAssigeeTab('OPEN')}
                            />
                            <Chip
                                label="In Progress"
                                className={`chip-item ${
                                    activeAssigneeTab === 'INPG' ? 'active' : ''
                                }`}
                                onClick={() => handleActiveAssigeeTab('INPG')}
                            />
                            <Chip
                                label="Closed"
                                className={`chip-item ${
                                    activeAssigneeTab === 'CLSD' ? 'active' : ''
                                }`}
                                onClick={() => handleActiveAssigeeTab('CLSD')}
                            />
                        </Stack>

                        <Box sx={{ mt: 2 }}>
                            <OutlinedInput
                                fullWidth
                                type="text"
                                placeholder="search"
                                className="search-item"
                                value={searchValue}
                                onChange={handleSearchValue}
                                endAdornment={
                                    <IconButton>
                                        <SearchOutlined
                                            sx={{
                                                color: theme.palette.common
                                                    .lightThemeBlue,
                                            }}
                                        />
                                    </IconButton>
                                }
                            />
                        </Box>

                        {getAgentActivityTypeSidebarData.isLoading ? (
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
                            <Box className="hiring-agent-table-data">
                                <DataGrid
                                    rows={searchFilterActivityList}
                                    columns={assigneeTableColumns}
                                    className="hiring-data-table"
                                    disableVirtualization
                                    pageSizeOptions={[100]}
                                    rowHeight={54}
                                    columnHeaderHeight={44}
                                    hideFooter
                                    onRowClick={handleRowClick}
                                    // onRowClick={handleRowClick}
                                />
                            </Box>
                        )}
                    </DialogContent>
                )}

                {isActivityDetailsOpen && (
                    <DialogContent>
                        <Stack className="viewing-stack">
                            <Typography variant="body2">Viewing</Typography>
                            <Typography variant="h6">
                                {
                                    assigneeActivityList.find(
                                        (assignee) =>
                                            assignee.id === activityDetailsInfo
                                    )?.name
                                }
                            </Typography>
                        </Stack>

                        <Stack className="content-between" sx={{ mt: 3 }}>
                            <Stack
                                flexDirection="row"
                                gap={1}
                                alignItems="center"
                            >
                                <Typography variant="body2">
                                    23rd Nov, 23
                                </Typography>
                                <ArrowForwardOutlined />
                                <Typography variant="body2">
                                    30th Nov, 23
                                </Typography>
                            </Stack>
                            <Typography variant="body2">2 days left</Typography>
                        </Stack>

                        <Card sx={{ mt: 2, p: 2 }}>
                            <Stack gap={2}>
                                <Stack className="content-between">
                                    <Chip
                                        label={
                                            assigneeActivityList.find(
                                                (assignee) =>
                                                    assignee.id ===
                                                    activityDetailsInfo
                                            )?.status
                                        }
                                        sx={{
                                            background:
                                                chipStatusColors[
                                                    assigneeActivityList.find(
                                                        (assignee) =>
                                                            assignee.id ===
                                                            activityDetailsInfo
                                                    )
                                                        ?.status as keyof StatusColors
                                                ] || null,
                                        }}
                                    />
                                    {/* <PriorityIcons val={2} /> */}
                                </Stack>

                                <Stack gap={0.5}>
                                    <Typography variant="h5">
                                        Renewal Payment Collection
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="light-text"
                                    >
                                        Advise client to pay their renewal fee
                                        to avoid their policy from getting
                                        lapsed.
                                    </Typography>
                                </Stack>

                                <Stack className="content-between">
                                    <Stack gap={1}>
                                        <Stack gap={0.5}>
                                            <Typography variant="h6">
                                                Arjun Sengupta
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                className="light-text"
                                            >
                                                +91 9383 13 3193
                                            </Typography>
                                        </Stack>
                                        <Stack gap={0.5}>
                                            <Typography variant="h6">
                                                ReAssure 2.0
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                className="light-text"
                                            >
                                                #49301-2331-22JF
                                            </Typography>
                                        </Stack>
                                        <Typography variant="body1">
                                            Expiry: 6th July, 23
                                        </Typography>
                                        <Typography variant="body1">
                                            Renewal Amount: ₹34,000
                                        </Typography>
                                    </Stack>
                                    <Box
                                        component="img"
                                        src="https://picsum.photos/90/60"
                                        borderRadius={2}
                                    />
                                </Stack>
                            </Stack>
                        </Card>

                        <Typography variant="h5" sx={{ mt: 2 }}>
                            2 Comments
                        </Typography>
                        <Card sx={{ mt: 2, p: 2 }}>
                            <OutlinedInput
                                type="text"
                                fullWidth
                                placeholder="Add Comment"
                                className="add-comment"
                                value={activityComment}
                                onChange={handleActivityComment}
                            />
                            <Stack
                                flexDirection="row"
                                justifyContent="flex-end"
                            >
                                <Button variant="text">Add Comment</Button>
                            </Stack>
                        </Card>

                        <Stack gap={3} sx={{ mt: 2 }}>
                            <Stack gap={0.5}>
                                <Stack className="content-between">
                                    <Typography variant="button">
                                        You
                                    </Typography>
                                    <Stack
                                        gap={0.5}
                                        flexDirection="row"
                                        alignItems="center"
                                    >
                                        <Typography variant="caption">
                                            Today, 3:54 PM
                                        </Typography>
                                        <IconButton
                                            sx={{
                                                p: 0,
                                                color: theme.palette.info.light,
                                            }}
                                        >
                                            <MoreVert />
                                        </IconButton>
                                    </Stack>
                                </Stack>
                                <Typography variant="body1">
                                    Called Arjun, seemed hesitant to make
                                    payment by this week.
                                </Typography>
                            </Stack>

                            <Stack gap={0.5}>
                                <Stack className="content-between">
                                    <Typography variant="button">
                                        You
                                    </Typography>
                                    <Stack
                                        gap={0.5}
                                        flexDirection="row"
                                        alignItems="center"
                                    >
                                        <Typography variant="caption">
                                            Today, 3:54 PM
                                        </Typography>
                                        <IconButton
                                            sx={{
                                                p: 0,
                                                color: theme.palette.info.light,
                                            }}
                                        >
                                            <MoreVert />
                                        </IconButton>
                                    </Stack>
                                </Stack>
                                <Typography variant="body1">
                                    Called Arjun, seemed hesitant to make
                                    payment by this week.
                                </Typography>
                            </Stack>
                        </Stack>

                        <Box sx={{ mt: 3 }}>
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={handleIsTakeActionDialogOpen}
                            >
                                Take Action
                            </Button>
                        </Box>

                        <Dialog
                            open={isTakeActionDialogOpen}
                            onClose={handleIsTakeActionDialogOpen}
                            PaperProps={{
                                sx: {
                                    background: theme.palette.background.paper,
                                    textAlign: 'center',
                                    margin: '0 20px',
                                    width: '100%',
                                    maxWidth: '420px',
                                    position: 'fixed',
                                    bottom: theme.spacing(2),
                                    right: theme.spacing(4),
                                    left: 'unset',
                                    padding: theme.spacing(2),
                                },
                            }}
                        >
                            <Typography variant="h6">Take Action</Typography>
                            <List>
                                <ListItem
                                    sx={{
                                        textAlign: 'center',
                                        color: theme.palette.info.light,
                                    }}
                                >
                                    <ListItemText primary="SEND PAYMENT LINK TO CUSTOMER" />
                                </ListItem>
                                <Divider />
                                <ListItem
                                    sx={{
                                        textAlign: 'center',
                                        color: theme.palette.info.light,
                                    }}
                                >
                                    <ListItemText primary="COPY PAYMENT LINK TO CLIPBOARD" />
                                </ListItem>
                                <Divider />
                                <ListItem
                                    sx={{
                                        textAlign: 'center',
                                        color: theme.palette.info.light,
                                    }}
                                >
                                    <ListItemText primary="REGISTER PAYMENT - CASH / CHEQUE" />
                                </ListItem>
                                <Divider />
                                <ListItem
                                    sx={{
                                        textAlign: 'center',
                                        color: theme.palette.common.redWarning,
                                    }}
                                >
                                    <ListItemText primary="CLOSE POLICY" />
                                </ListItem>
                            </List>
                        </Dialog>
                    </DialogContent>
                )}
            </ActivityDrawerStyle>
        </Drawer>
    )
}

const ActivityDrawerStyle = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
    },
    '.chip-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        overflow: 'auto',
        marginTop: theme.spacing(3),
        '& .chip-item': {
            padding: theme.spacing(0.8),
            borderRadius: theme.spacing(5),
            background: theme.palette.background.paper,
            '&.active': {
                background: theme.palette.info.main,
            },
        },
    },
    '.search-item': {
        background: theme.palette.background.paper,
        borderRadius: theme.spacing(4),
    },
    '.add-comment': {
        background: theme.palette.background.paper,
        border: 0,
    },
    '.hiring-agent-table-data': {
        marginTop: '1em',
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
        },

        '& .MuiDataGrid-row:hover': {
            background: theme.palette.common.darkBlue,
        },
        '& .MuiDataGrid-cell': {
            border: 0,
            padding: '0 16px',
        },
        '& .MuiDataGrid-cell:focus': {
            outline: 'none',
        },
        '.MuiDataGrid-columnHeaders': {
            background: theme.palette.common.darkBlue,
            padding: '0 12px',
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
    '.viewing-stack': {
        flexDirection: 'row',
        gap: theme.spacing(1),
        alignItems: 'center',
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        borderRadius: theme.spacing(1),
        background: theme.palette.common.darkBlue,
    },
    '.light-text': {
        opacity: 0.5,
    },
}))
