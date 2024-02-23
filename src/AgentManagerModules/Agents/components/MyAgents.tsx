import { SearchOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Container,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    OutlinedInput,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import { Fragment, SetStateAction, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IAgentLabels } from 'src/utilities'
import { useMyAgentsFunction } from '../hooks'

const CustomFooter = ({
    pageIndex,
    setPageIndex,
    pageSize,
    agentRowsCount,
}: {
    pageIndex: string
    setPageIndex: React.Dispatch<SetStateAction<string>>
    pageSize: string
    agentRowsCount: IAgentLabels[] | undefined
}) => {
    const [searchParams] = useSearchParams()
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 0',
            }}
        >
            <Box>
                {pageIndex !== '0' && (
                    <Button
                        variant="text"
                        color="primary"
                        onClick={() =>
                            setPageIndex((prevIndex) => {
                                const pgId = parseInt(prevIndex, 10) - 1
                                return pgId.toString()
                            })
                        }
                    >
                        Previous Page
                    </Button>
                )}
            </Box>

            {(parseInt(pageIndex, 10) + 1) * parseInt(pageSize, 10) <
                (agentRowsCount?.find(
                    (rows) =>
                        rows.labelCode === searchParams.get('category') ??
                        'ACTV'
                )?.labelCount ?? 0) && (
                <Button
                    variant="text"
                    color="primary"
                    onClick={() =>
                        setPageIndex((prevIndex) => {
                            const pgId = parseInt(prevIndex, 10) + 1
                            return pgId.toString()
                        })
                    }
                >
                    Next Page
                </Button>
            )}
        </div>
    )
}

export const MyAgents = () => {
    const theme = useTheme()
    const {
        rowSelectionModel,
        getAgentMasterData,
        agentTableColumns,
        setRowSelectionModel,
        // currentHiringActiveChip,
        handleRowClick,
        isAssignToDialogOpen,
        setIsAssignToDialogOpen,
        allAgentsList,
        assignAgentToElse,
        activeMenuProp,
        agentRowsCount,
        handleCurrentActiveTab,
        searchValue,
        handleSearchValue,
        moveAgentToArchive,
        handleDiscardSelection,
        searchMasterAgentData,
        pageIndex,
        setPageIndex,
        pageSize,
    } = useMyAgentsFunction()

    const [searchParams, setSearchParams] = useSearchParams()
    const [agentSearchValue, setAgentSearchValue] = useState<string>('')

    const handleAgentSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setAgentSearchValue(event.target.value)
    }

    const searchFilterAgentsList = allAgentsList.filter(
        (agent) =>
            agent.firstName
                .toLowerCase()
                .includes(agentSearchValue.toLowerCase()) ||
            agent.lastName
                .toLowerCase()
                .includes(agentSearchValue.toLowerCase())
    )

    return (
        <AgentListStyles>
            <Container>
                {rowSelectionModel.length === 0 ? (
                    <Stack className="chip-filter-container">
                        <Stack className="chip-container">
                            <Chip
                                label={`Active (${
                                    agentRowsCount?.find(
                                        (rows) => rows.labelCode === 'ACTV'
                                    )?.labelCount ?? '0'
                                })`}
                                className={`chip-item ${
                                    searchParams.get('category') === 'ACTV' ||
                                    searchParams.get('category') === null
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() => handleCurrentActiveTab('ACTV')}
                            />
                            <Chip
                                label={`Archived (${
                                    agentRowsCount?.find(
                                        (rows) => rows.labelCode === 'ARCH'
                                    )?.labelCount ?? '0'
                                })`}
                                className={`chip-item ${
                                    searchParams.get('category') === 'ARCH'
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() => handleCurrentActiveTab('ARCH')}
                            />
                        </Stack>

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
                ) : (
                    <Stack className="selected-items-container">
                        <Stack className="selected-items-btns">
                            <Typography variant="h6">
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
                                    onClick={() =>
                                        moveAgentToArchive(
                                            rowSelectionModel.map(String)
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
                                    onClick={() =>
                                        setIsAssignToDialogOpen(true)
                                    }
                                >
                                    Assign To Else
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

                <Box className="hiring-agent-table-data">
                    {getAgentMasterData.isFetching ? (
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                my: 4,
                            }}
                        >
                            <CircularProgress color="primary" />
                        </Box>
                    ) : (
                        <DataGrid
                            rows={searchMasterAgentData}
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
                            checkboxSelection={
                                searchParams.get('category') === 'ACTV' ||
                                searchParams.get('category') === null
                            }
                            disableRowSelectionOnClick={
                                searchParams.get('category') === 'ARCH'
                            }
                            onRowClick={
                                searchParams.get('category') === 'ACTV' ||
                                searchParams.get('category') === null
                                    ? handleRowClick
                                    : undefined
                            }
                            slots={{
                                footer: () => (
                                    <CustomFooter
                                        pageIndex={pageIndex}
                                        setPageIndex={setPageIndex}
                                        pageSize={pageSize}
                                        agentRowsCount={agentRowsCount}
                                        // currentHiringActiveChip={
                                        //     currentHiringActiveChip
                                        // }
                                    />
                                ),
                            }}
                        />
                    )}
                </Box>

                <Dialog
                    open={isAssignToDialogOpen}
                    onClose={() => setIsAssignToDialogOpen(false)}
                    scroll="paper"
                    PaperProps={{
                        style: {
                            width: '400px',
                            maxHeight: '400px',
                            background: theme.palette.primary.dark,
                        },
                    }}
                >
                    <DialogTitle>
                        <OutlinedInput
                            type="text"
                            placeholder="Search Agent to Assign"
                            value={agentSearchValue}
                            onChange={handleAgentSearchValue}
                            fullWidth
                            endAdornment={
                                <IconButton>
                                    <SearchOutlined />
                                </IconButton>
                            }
                            sx={{
                                background: theme.palette.background.paper,
                            }}
                        />
                    </DialogTitle>
                    <DialogContent sx={{ px: 1 }}>
                        <List sx={{ p: 0 }}>
                            {searchFilterAgentsList.map((agent, index) => (
                                <Fragment key={agent.userId}>
                                    <ListItem disableGutters sx={{ p: 0 }}>
                                        <ListItemButton
                                            sx={{ py: 1 }}
                                            onClick={() =>
                                                rowSelectionModel
                                                    ? assignAgentToElse(
                                                          rowSelectionModel.map(
                                                              String
                                                          ),
                                                          agent.userId
                                                      )
                                                    : assignAgentToElse(
                                                          [activeMenuProp.id],
                                                          agent.userId
                                                      )
                                            }
                                        >
                                            <ListItemText
                                                primary={`${agent.firstName} ${agent.lastName}`}
                                            />
                                        </ListItemButton>
                                    </ListItem>
                                    {searchFilterAgentsList.length - 1 !==
                                        index && <Divider />}
                                </Fragment>
                            ))}
                        </List>
                    </DialogContent>
                </Dialog>
            </Container>
        </AgentListStyles>
    )
}

export const AgentListStyles = styled(Box)(({ theme }) => ({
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
            padding: theme.spacing(2.5),
            borderRadius: theme.spacing(5),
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
                color: theme.palette.common.white,
                opacity: '0.4',
            },
        },

        '& .MuiDataGrid-row:hover': {
            background: theme.palette.common.darkBlue,
        },
        '& .MuiDataGrid-cell': {
            border: 0,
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
    '.selected-items-container': {
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(3),
        flexDirection: 'row',
        gap: theme.spacing(3),
        justifyContent: 'space-between',
        '& .title-text': {
            fontWeight: 700,
        },
    },
    '.selected-items-btns': {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(2),
        '.selected-items-btn': {
            padding: 0,
            lineHeight: 1,
        },
    },
}))
