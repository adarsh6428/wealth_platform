import {
    ArrowDropDownOutlined,
    CallOutlined,
    Close,
    EmailOutlined,
    Search,
} from '@mui/icons-material'
import { TabContext, TabList } from '@mui/lab'
import {
    Box,
    Button,
    Dialog,
    Divider,
    Drawer,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Switch,
    Tab,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { differenceInDays, format } from 'date-fns'
import { useMemo, useState } from 'react'
import { FormProvider, useFormContext } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router-dom'
import {
    ButtonContainer,
    CustomerDetailsCard,
    DarkPaper,
    DropDown,
    Header,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { ILead, useStartNew } from '..'

interface IStartNewProps {
    newStartLeads?: ILead[]
}

interface IFilterProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const filterOptions = {
    AddedOn: [
        { label: 'Any Time', value: 'Any Time' },
        { label: 'Last 7 Days', value: 'Last 7 Days' },
        { label: 'Last 30 Days', value: 'Last 30 Days' },
        { label: 'Last 90 Days', value: 'Last 90 Days' },
    ],
    ClientType: [
        { label: 'Prospect', value: 'Prospect' },
        { label: 'Customer', value: 'Customer' },
    ],
    FnaStatus: [
        { label: 'Pending', value: 'Pending' },
        { label: 'Completed', value: 'Completed' },
    ],
    GoalStatus: [
        { label: 'Pending', value: 'Pending' },
        { label: 'Completed', value: 'Completed' },
    ],
    ProductsSold: [{ label: 'Any', value: 'Any' }],
    LastInteraction: [
        { label: 'Any Time', value: 'Any Time' },
        { label: 'Last 7 Days', value: 'Last 7 Days' },
        { label: 'Last 30 Days', value: 'Last 30 Days' },
        { label: 'Last 90 Days', value: 'Last 90 Days' },
    ],
    Source: [
        { label: 'Agent', value: 'Agent' },
        { label: 'Agent Manager', value: 'Agent Manager' },
    ],
}

const ProspectCard = ({ prospectDetails }: { prospectDetails: ILead }) => {
    const {
        lastInteracted,
        fullName,
        mobile,
        email,
        createdOn,
        addedby,
        customerId,
    } = prospectDetails
    const daysSinceLastInteracted = differenceInDays(
        new Date(),
        new Date(lastInteracted ?? new Date())
    )
    const theme = useTheme()

    return (
        <Link
            to={`/${customerId}/prospect-profile`}
            style={{
                color: theme.palette.common.white,
                textDecoration: 'none',
            }}
        >
            <Stack p={2} borderRadius={5} bgcolor="background.paper">
                <Stack direction="row" justifyContent="space-between">
                    <Stack direction="column" gap={1}>
                        <Typography variant="h6">{fullName}</Typography>

                        {/* <Typography variant="body2" fontSize={11}>
                        Last Interacted :
                        {lastInteracted
                            ? format(new Date(lastInteracted), 'dd,MMMM,yy')
                            : 'Never'}
                    </Typography> */}
                        {Number(daysSinceLastInteracted) >= 3 && (
                            <Typography variant="body2" color="error">
                                No Interaction since {daysSinceLastInteracted}{' '}
                                Days
                            </Typography>
                        )}
                    </Stack>

                    <Stack alignItems="end" direction="row" gap={1}>
                        {mobile && (
                            <IconButton
                                sx={{
                                    backgroundColor: 'info.main',
                                    p: 0.6,
                                    height: 35,
                                    width: 35,
                                }}
                                disableRipple
                            >
                                <CallOutlined
                                    sx={{
                                        alignSelf: 'end',
                                    }}
                                />
                            </IconButton>
                        )}
                        {email && (
                            <IconButton
                                sx={{
                                    backgroundColor: 'info.main',
                                    p: 0.6,
                                    height: 35,
                                    width: 35,
                                }}
                                disableRipple
                            >
                                <EmailOutlined
                                    sx={{
                                        alignSelf: 'end',
                                    }}
                                />
                            </IconButton>
                        )}
                    </Stack>
                </Stack>
                <Divider sx={{ mt: 1.5, mb: 1.5 }} />
                <Typography variant="body2" fontSize={11}>
                    Date Added:{' '}
                    {format(new Date(createdOn ?? new Date()), 'dd MMM, yy')} ,{' '}
                    {addedby ? `From ${addedby}` : 'By Self'}
                </Typography>
            </Stack>
        </Link>
    )
}

const Filters = ({ open, setOpen }: IFilterProps) => {
    const handleClose = () => setOpen(false)
    const { watch, resetField } = useFormContext()
    const onReset = () => {
        resetField('filters.AddedOn')
        resetField('filters.ClientType')
        resetField('filters.FnaStatus')
        resetField('filters.GoalStatus')
        resetField('filters.ProductsSold')
        resetField('filters.LastInteraction')
        resetField('filters.Source')
    }
    const { isMobile } = useViewPort()
    return (
        <Dialog
            PaperComponent={DarkPaper}
            fullScreen={isMobile}
            fullWidth={!isMobile}
            maxWidth={!isMobile ? 'md' : false}
            open={open}
            onClose={handleClose}
        >
            <Header
                disableBack
                options={{
                    text: {
                        title: 'Filter-Clients',
                    },
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => handleClose(),
                    },
                }}
            />
            <Stack p={2}>
                {Object.keys(watch('filters')).map((filter) => {
                    const label = filter.replace(/([a-z])([A-Z])/g, '$1 $2')
                    return (
                        <DropDown
                            key={filter}
                            variant="light"
                            name={`filters.${filter}`}
                            label={label}
                            options={
                                filterOptions[
                                    filter as keyof typeof filterOptions
                                ]
                            }
                        />
                    )
                })}
            </Stack>
            <ButtonContainer>
                <Button
                    onClick={onReset}
                    fullWidth
                    variant="text"
                    color="secondary"
                >
                    Reset Filters
                </Button>
                <Button onClick={handleClose} fullWidth variant="contained">
                    See Results
                </Button>
            </ButtonContainer>
        </Dialog>
    )
}
export function StartNew({ newStartLeads }: IStartNewProps) {
    const [showSortByMenu, setShowSortByMenu] = useState(false)
    const [showFilters, setShowFilters] = useState(false)
    const [showDetailedView, setShowDetailedView] = useState(false)
    const [searchParam, setSearchParam] = useSearchParams()
    const [selectedTab, setSelectedTab] = useState<'customers' | 'prospects'>(
        (searchParam.get('start-new-tab') as 'customers' | 'prospects') ||
            'customers'
    )
    const [anchorProspectEl, setAnchorProspectEl] =
        useState<null | HTMLElement>(null)
    const handleProspectMeunClick = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        setAnchorProspectEl(event.currentTarget)
    }
    const prospectMenuOpen = Boolean(anchorProspectEl)
    const [currentMenuItem, setCurrentMenuItem] = useState<'active' | 'parked'>(
        'active'
    )
    const handleProspectMenuClose = () => {
        setAnchorProspectEl(null)
    }
    const handleProspectMenuSelect = (val: 'active' | 'parked') => {
        setCurrentMenuItem(val)
        handleProspectMenuClose()
    }
    const sortByOptions = [
        {
            value: 'Added on - Recent to Oldest',
            label: 'Added on - Recent to Oldest',
        },

        {
            value: 'Added On - Oldest to Recent',
            label: 'Added On - Oldest to Recent',
        },

        {
            value: 'Last Interacted - Recent to Oldest',
            label: 'Last Interacted - Recent to Oldest',
        },

        {
            value: 'Last Interacted - Oldest to Recent',
            label: 'Last Interacted - Oldest to Recent',
        },
    ]

    const handleSwitchToggle = () => {
        setShowDetailedView((p) => !p)
    }

    const theme = useTheme()

    const [limit, setLimit] = useState(50)
    const { searchedLeads, startNewForm } = useStartNew({
        newStartLeads: newStartLeads ?? [],
        selectedTab,
        currentMenuItem,
    })
    const paginatedLeads = useMemo(
        () => searchedLeads.slice(0, limit),
        [limit, searchedLeads]
    )
    const { watch } = startNewForm
    const { isMobile } = useViewPort()

    return (
        <FormProvider {...startNewForm}>
            <StartNewStyled>
                <Filters open={showFilters} setOpen={setShowFilters} />
                <TabContext value={selectedTab}>
                    <TabList
                        onChange={(_, value) => {
                            setSelectedTab(value)
                            const newParams = new URLSearchParams(searchParam)
                            newParams.set('start-new-tab', value)
                            setSearchParam(newParams, { replace: true })
                        }}
                        textColor="secondary"
                        TabIndicatorProps={{
                            sx: {
                                display: 'none',
                            },
                        }}
                        sx={{
                            '.MuiTabs-flexContainer': {
                                p: 2,
                                gap: 2,
                                pb: 0,
                            },
                            '.MuiTab-root': {
                                color: 'common.white',
                                textTransform: 'inherit',
                                flex: 0.35,
                                fontSize: 14,
                                fontWeight: 700,
                                borderRadius: 20,
                            },
                        }}
                    >
                        <Tab
                            sx={{
                                backgroundColor:
                                    selectedTab === 'customers'
                                        ? 'info.main'
                                        : 'primary.dark',
                            }}
                            label="Customers"
                            value="customers"
                            aria-expanded="false"
                            aria-label="Toggle menu"
                        />
                        <Tab
                            sx={{
                                backgroundColor:
                                    selectedTab === 'prospects'
                                        ? 'info.main'
                                        : 'primary.dark',
                            }}
                            label="Prospects"
                            value="prospects"
                            aria-expanded="false"
                            aria-label="Toggle menu"
                        />
                    </TabList>

                    <Stack p={2} direction="column" gap={2}>
                        <TextInput
                            label="Search"
                            variant="light"
                            name="searchStartNewValue"
                            sx={{
                                borderRadius: 4,
                                backgroundColor: theme.palette.background.paper,
                            }}
                            endAdornment={<Search />}
                            placeholder="Client Name"
                        />
                        {selectedTab === 'customers' && (
                            <Stack
                                p="8px 15px"
                                bgcolor="primary.dark"
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                borderRadius={4}
                            >
                                <Typography variant="h6">
                                    Detailed view
                                </Typography>
                                <Switch
                                    checked={showDetailedView}
                                    onChange={handleSwitchToggle}
                                    inputProps={{ 'aria-label': 'controlled' }}
                                />
                            </Stack>
                        )}
                        {watch('searchStartNewValue') !== '' && (
                            <Typography variant="h6">
                                {searchedLeads?.length} FOUND
                            </Typography>
                        )}
                        {selectedTab === 'prospects' && (
                            <Box>
                                <Button
                                    onClick={handleProspectMeunClick}
                                    variant="text"
                                    sx={{
                                        textTransform: 'inherit',
                                        color: theme.palette.common.white,
                                        fontSize: '1.2em',
                                    }}
                                >
                                    {currentMenuItem === 'active'
                                        ? 'Active Prospects'
                                        : 'Parked Prospects'}
                                    {'  '}
                                    <ArrowDropDownOutlined
                                        sx={{ color: 'info.main' }}
                                    />
                                </Button>
                                <Menu
                                    anchorEl={anchorProspectEl}
                                    open={prospectMenuOpen}
                                    onClose={handleProspectMenuClose}
                                    MenuListProps={{
                                        sx: {
                                            backgroundColor: 'primary.dark',
                                        },
                                    }}
                                >
                                    <MenuItem
                                        onClick={() =>
                                            handleProspectMenuSelect('active')
                                        }
                                    >
                                        Active Prospects
                                    </MenuItem>
                                    <MenuItem
                                        onClick={() =>
                                            handleProspectMenuSelect('parked')
                                        }
                                    >
                                        Parked Prospects
                                    </MenuItem>
                                </Menu>
                            </Box>
                        )}
                    </Stack>
                    <Stack direction="column" gap={2} p={2} mb={6}>
                        {paginatedLeads.map(
                            (lead, index) => {
                                const userDetails = [
                                    lead?.gender?.toUpperCase(),
                                    lead.smokingstatus
                                        ? 'Smoker'
                                        : 'Non-Smoker',
                                    lead.city,
                                    lead.marritalstatus,
                                ]
                                const redirectionUrl = `/${lead.customerId}/profile/?type=customer`
                                return selectedTab === 'prospects' ? (
                                    <ProspectCard prospectDetails={lead} />
                                ) : (
                                    <CustomerDetailsCard
                                        redirectionUrl={redirectionUrl}
                                        customerDetails={{
                                            name: lead.fullName,
                                            customerId: lead.customerId ?? '',
                                            dob: lead.dob,
                                            userDetails: userDetails
                                                .filter((detail) =>
                                                    Boolean(detail)
                                                )
                                                .join(', '),
                                            lastInteraction:
                                                lead.lastInteracted,
                                            isEmailAvailable: !!lead.email,
                                            isMobileAvailable: !!lead.mobile,
                                            createdOn: lead.createdOn,
                                            isFnaDone:
                                                lead.fnacompleted === '1',
                                            isGoalDone:
                                                lead.goalcompleted === '1',
                                            productsSold: 0,
                                            addedBy: lead.addedby,
                                            emailId: lead.email,
                                            phoneNumber: lead.mobile,
                                        }}
                                        showDetailedView={showDetailedView}
                                        key={lead.customerId}
                                    />
                                )
                            }
                            // <Stack
                            //     key={
                            //         // DISABLED BECAUSE GETTING REPEATED / DUMMY DATA SO UNIQUE KEYS CAN NOT BE MADE
                            //         // eslint-disable-next-line react/no-array-index-key
                            //         lead.planName +
                            //         lead.fullName +
                            //         lead.customerId +
                            //         index
                            //     }
                            //     direction="column"
                            // >

                            // </Stack>
                            // )
                        )}

                        {paginatedLeads.length !== searchedLeads.length && (
                            <Button
                                sx={{ my: 1 }}
                                size="large"
                                variant="contained"
                                onClick={() => setLimit((prev) => prev + 50)}
                            >
                                Show more
                            </Button>
                        )}
                    </Stack>

                    <ButtonContainer
                        sx={{
                            bottom: isMobile ? '56px' : '0px',
                            borderBottom: '1px solid',
                            borderColor: 'common.white',
                            justifyContent: 'space-around',
                            p: 1,
                            position: 'fixed',
                            width: !isMobile ? '1150px' : '100%',
                            left: !isMobile ? 'auto' : 0,
                        }}
                    >
                        <Stack
                            flexDirection="row"
                            justifyContent="space-around"
                            alignItems="center"
                            width="100%"
                        >
                            {selectedTab !== 'prospects' && (
                                <>
                                    <Button
                                        onClick={() => setShowFilters(true)}
                                        variant="text"
                                        color="secondary"
                                    >
                                        Filter
                                    </Button>
                                    <Divider
                                        orientation="vertical"
                                        sx={{ height: 20 }}
                                    />
                                </>
                            )}

                            <Button
                                onClick={() => setShowSortByMenu(true)}
                                variant="text"
                                color="secondary"
                            >
                                Sort
                            </Button>
                        </Stack>
                    </ButtonContainer>
                    <Drawer
                        open={showSortByMenu}
                        onClose={() => setShowSortByMenu(false)}
                        anchor="bottom"
                        sx={{
                            zIndex: '1500',
                        }}
                        PaperProps={{
                            style: {
                                borderRadius: '20px',
                                margin: isMobile ? '16px' : 'auto',
                                width: !isMobile ? 'fit-content' : 'inherit',
                            },
                        }}
                    >
                        <Stack p={2}>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h4">Sort By</Typography>
                                <IconButton
                                    onClick={() => setShowSortByMenu(false)}
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                            <RadioButtons
                                label=""
                                name="sortBy"
                                options={sortByOptions}
                                variant="light"
                                sx={{ gap: 0, p: 0 }}
                            />
                        </Stack>
                    </Drawer>
                </TabContext>
            </StartNewStyled>
        </FormProvider>
    )
}

const StartNewStyled = styled(Stack)(() => ({
    '.filter-btn-bottom': {
        width: '100%',
        position: 'sticky',
        bottom: '56px',
        borderBottom: '1px solid',
        borderColor: 'common.white',
    },
}))
