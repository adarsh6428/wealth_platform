import { Close, SearchOutlined, West } from '@mui/icons-material'
import {
    Box,
    Chip,
    CircularProgress,
    DialogContent,
    DialogTitle,
    Divider,
    Drawer,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import clsx from 'clsx'
import { PerformanceProgress } from 'src/components'
import { IActivityDetails, IActivityDrawerProps } from 'src/utilities'
import { useActivityDrawerFunctions } from '../..'
import { ActivityContent, PriorityIcons } from '../Common'

export const ActivityDrawer: React.FC<IActivityDrawerProps> = ({
    activityDrawerOpen,
    handleActivityDrawer,
    isActivityOpenSection,
    handleIsActivityOpen,
}) => {
    const theme = useTheme()

    const {
        currentSelectedActivityObject,
        circularProgressColors,
        activeAssigneeTab,
        handleActiveAssigeeTab,
        searchValue,
        handleSearchValue,
        getAgentActivityTypeSidebarData,
        searchFilterActivityList,
        assigneeTableColumns,
        handleRowClick,
        activitySideBarDetails,
        activityAgentDetailsInfo,
        searchAgentActivityListFilter,
        agentActivityListColumns,
        handleAgentRowClick,
        currentClientActivityObject,
    } = useActivityDrawerFunctions({ handleIsActivityOpen })

    return (
        <Drawer
            open={activityDrawerOpen}
            onClose={handleActivityDrawer}
            anchor="right"
            PaperProps={{
                sx: {
                    background: theme.palette.common.black,
                    width: '100%',
                    maxWidth: '600px',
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
                            {(isActivityOpenSection === 'client' ||
                                isActivityOpenSection === 'activity') && (
                                <IconButton
                                    onClick={() =>
                                        isActivityOpenSection === 'client'
                                            ? handleIsActivityOpen('agent')
                                            : handleIsActivityOpen('client')
                                    }
                                    aria-label="Back button"
                                >
                                    <West />
                                </IconButton>
                            )}
                            <Typography variant="h6">
                                {isActivityOpenSection === 'client'
                                    ? 'List of Activity Instances'
                                    : `Managed Activity's Details`}
                            </Typography>
                        </Stack>
                        <IconButton
                            onClick={handleActivityDrawer}
                            disableRipple
                            aria-label="Close"
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <Divider />

                {isActivityOpenSection === 'agent' && (
                    <DialogContent>
                        <Stack className="content-between">
                            <Stack gap={2}>
                                <Typography variant="h3">
                                    {
                                        currentSelectedActivityObject?.activityDesc
                                    }
                                </Typography>
                                <Stack
                                    flexDirection="row"
                                    gap={2}
                                    alignItems="flex-start"
                                >
                                    <PriorityIcons
                                        val={
                                            currentSelectedActivityObject?.priority ??
                                            ''
                                        }
                                    />
                                </Stack>
                            </Stack>
                            <PerformanceProgress
                                progressValue={
                                    currentSelectedActivityObject?.activityClosed ??
                                    0
                                }
                                maxValue={
                                    currentSelectedActivityObject?.activityCount ??
                                    0
                                }
                                isBlock
                                background={theme.palette.grey[300]}
                                colors={circularProgressColors}
                                size={80}
                                valueInCompletePercent
                                showPercentage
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
                                    onRowClick={(data) =>
                                        handleRowClick(
                                            data.row.assignedTo,
                                            'client'
                                        )
                                    }
                                />
                            </Box>
                        )}
                    </DialogContent>
                )}

                {isActivityOpenSection === 'client' && (
                    <DialogContent>
                        <Stack className="content-between">
                            <Stack gap={1}>
                                <Typography variant="h4">
                                    {
                                        activitySideBarDetails.find(
                                            (activity) =>
                                                activity.assignedTo ===
                                                activityAgentDetailsInfo
                                        )?.assignedName
                                    }
                                </Typography>
                                <Box>
                                    <Typography variant="body2">
                                        {
                                            activitySideBarDetails.find(
                                                (activity) =>
                                                    activity.assignedTo ===
                                                    activityAgentDetailsInfo
                                            )?.assignedTo
                                        }
                                    </Typography>
                                </Box>
                            </Stack>
                        </Stack>
                        <Divider sx={{ mt: 3 }} />
                        <Stack className="content-between" sx={{ mt: 3 }}>
                            <Stack gap={0.5} alignItems="flex-start">
                                <Typography variant="h4">
                                    {
                                        currentSelectedActivityObject?.activityDesc
                                    }
                                </Typography>
                            </Stack>
                            <PerformanceProgress
                                progressValue={
                                    currentSelectedActivityObject?.activityClosed ??
                                    0
                                }
                                maxValue={
                                    currentSelectedActivityObject?.activityCount ??
                                    0
                                }
                                isBlock
                                background={theme.palette.grey[300]}
                                colors={circularProgressColors}
                                size={80}
                                showPercentage
                                valueInCompletePercent
                            />
                        </Stack>
                        <Typography variant="h4" sx={{ mt: 3 }}>
                            All Instances
                        </Typography>
                        <Stack className="chip-container">
                            <Chip
                                label="All"
                                className={clsx('chip-item', {
                                    active: activeAssigneeTab === 'All',
                                })}
                                onClick={() => handleActiveAssigeeTab('All')}
                            />
                            <Chip
                                label="Open"
                                className={clsx('chip-item', {
                                    active: activeAssigneeTab === 'OPEN',
                                })}
                                onClick={() => handleActiveAssigeeTab('OPEN')}
                            />
                            <Chip
                                label="In Progress"
                                className={clsx('chip-item', {
                                    active: activeAssigneeTab === 'WIP',
                                })}
                                onClick={() => handleActiveAssigeeTab('WIP')}
                            />
                            <Chip
                                label="Closed"
                                className={clsx('chip-item', {
                                    active: activeAssigneeTab === 'CLOSED',
                                })}
                                onClick={() => handleActiveAssigeeTab('CLOSED')}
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
                                dsad
                                <DataGrid
                                    rows={searchAgentActivityListFilter}
                                    columns={agentActivityListColumns}
                                    className="hiring-data-table"
                                    disableVirtualization
                                    pageSizeOptions={[100]}
                                    rowHeight={54}
                                    columnHeaderHeight={44}
                                    hideFooter
                                    onRowClick={(data) =>
                                        handleAgentRowClick(data, 'activity')
                                    }
                                />
                            </Box>
                        )}
                    </DialogContent>
                )}

                {isActivityOpenSection === 'activity' && (
                    <>
                        <Stack className="viewing-stack" mx={2} mt={2}>
                            <Typography variant="body2">Viewing</Typography>
                            <Typography variant="h6">
                                {
                                    currentClientActivityObject?.taskSubHeading.split(
                                        '|'
                                    )[0]
                                }
                            </Typography>
                        </Stack>

                        <ActivityContent
                            activity={
                                currentClientActivityObject as IActivityDetails
                            }
                        />
                    </>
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
