import { ArrowDropDownOutlined, Close, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Container,
    Dialog,
    Divider,
    IconButton,
    LinearProgress,
    Menu,
    MenuItem,
    Slider,
    Stack,
    Typography,
    linearProgressClasses,
    styled,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { TBeltName } from 'src/utilities'
import { BeltStars, EditorChoiceIcon } from '.'
import { useAgentProfileBeltPerformance } from '../hooks'

export const AgentProfilePerformanceTier = () => {
    // const now = new Date()
    const theme = useTheme()
    const navigate = useNavigate()

    const {
        marks,
        beltName,
        getBgColor,
        contentShow,
        apiBeltData,
        beltNameMap,
        agentDetails,
        currentMenuItem,
        dataTierBenefits,
        anchorProspectEl,
        prospectMenuOpen,
        handleContentShow,
        setCurrentMenuItem,
        profilePerformanceRes,
        handleProspectMeunClick,
        handleProspectMenuClose,
        handleProspectMenuSelect,
        getUserProfilePerformance,
    } = useAgentProfileBeltPerformance()

    useEffect(() => {
        setCurrentMenuItem(apiBeltData ?? 'White-Belt')
    }, [apiBeltData, setCurrentMenuItem])

    return (
        <AgentProfilePerformanceTierStyles>
            <Header
                options={{
                    text: {
                        title: 'Sales Performance',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            {/* <Stack className="performance-month-container">
                <IconButton
                    sx={{ padding: 0 }}
                    onClick={() => handlePreviousMonth()}
                    disabled={
                        date.month === createdDate.getMonth() &&
                        date.year === createdDate.getFullYear()
                    }
                >
                    <West />
                </IconButton>
                <Typography variant="body1">
                    {monthNames[date.month]} {date.year}
                </Typography>
                <IconButton
                    sx={{ padding: 0 }}
                    onClick={() => handleNextMonth()}
                    disabled={
                        date.month === now.getMonth() &&
                        date.year === now.getFullYear()
                    }
                >
                    <East />
                </IconButton>
            </Stack> */}

            {getUserProfilePerformance.isLoading ? (
                <Box sx={{ my: 4, textAlign: 'center' }}>
                    <CircularProgress sx={{ color: 'common.white' }} />
                </Box>
            ) : (
                <Container>
                    <Stack>
                        <Stack className="content-between">
                            <Typography variant="h5">
                                Performance Ranking
                            </Typography>
                        </Stack>
                        <Stack flexDirection="row" sx={{ pt: 2 }}>
                            <Box
                                component="img"
                                src="/assets/images/cone-left.svg"
                            />
                            <Card
                                sx={{
                                    flex: 1,
                                    minHeight: 140,
                                    display: 'flex',
                                    p: 2,
                                    borderRadius: 3,
                                    justifyContent: 'space-between',
                                }}
                            >
                                <Stack justifyContent="space-between">
                                    <Stack gap={0.5}>
                                        <EditorChoiceIcon
                                            color={
                                                beltNameMap[apiBeltData]?.color
                                            }
                                        />
                                        <Typography
                                            variant="h4"
                                            color={
                                                beltNameMap[apiBeltData]?.color
                                            }
                                        >
                                            {beltNameMap[apiBeltData]?.name}
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        variant="caption"
                                        sx={{ opacity: 0.5 }}
                                    >
                                        {`Since ${format(new Date(agentDetails?.createdon ?? 0), 'd-MMM-yyyy')}`}
                                    </Typography>
                                </Stack>
                                <BeltStars
                                    color={beltNameMap[apiBeltData]?.color}
                                />
                            </Card>
                            <Box
                                component="img"
                                src="/assets/images/cone-right.svg"
                            />
                        </Stack>
                    </Stack>
                    <Box sx={{ px: 2, pt: 2 }}>
                        <Slider
                            value={parseFloat(
                                profilePerformanceRes?.userPerformanceDetails
                                    .performanceValue ?? ''
                            )}
                            marks={marks}
                        />
                    </Box>
                    <Stack className="content-between">
                        <Typography variant="h5">
                            Performance Parameters
                        </Typography>
                    </Stack>
                    {profilePerformanceRes?.beltCalculations?.map(
                        (item, index) => (
                            <Box key={item.parametername}>
                                <Stack
                                    py={1.5}
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                >
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        gap={1}
                                    >
                                        <InfoOutlined
                                            onClick={handleContentShow}
                                            sx={{ color: 'info.main' }}
                                        />
                                        <Typography textTransform="capitalize">
                                            {item.parametername}
                                        </Typography>
                                    </Stack>
                                    <LinearProgress
                                        variant="determinate"
                                        value={
                                            (item.totalCompleted /
                                                item.totalTarget ?? 0) * 100
                                        }
                                        sx={{
                                            width: '100px',
                                            '& .MuiLinearProgress-bar': {
                                                backgroundColor: getBgColor(
                                                    item.totalCompleted,
                                                    item.totalTarget
                                                ),
                                            },
                                        }}
                                    />
                                </Stack>
                                {index <
                                    (profilePerformanceRes?.beltCalculations
                                        ?.length ?? 0) -
                                        1 && <Divider />}
                            </Box>
                        )
                    )}
                    <Stack mt={3} gap={2}>
                        <Stack>
                            <Typography variant="body1">
                                Tier Benefits
                            </Typography>
                            <Box>
                                <Button
                                    onClick={handleProspectMeunClick}
                                    variant="text"
                                    className="no-background-menu"
                                >
                                    {beltName}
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
                                    {Object.entries(beltNameMap).map(
                                        ([key, value]) => (
                                            <MenuItem
                                                key={value.name}
                                                onClick={() =>
                                                    handleProspectMenuSelect(
                                                        key as TBeltName
                                                    )
                                                }
                                            >
                                                {value.name}
                                            </MenuItem>
                                        )
                                    )}
                                </Menu>
                            </Box>
                        </Stack>

                        <Stack gap={3} mb={3}>
                            {dataTierBenefits
                                .filter((item) =>
                                    item.applicable.includes(currentMenuItem)
                                )
                                .map((item) => (
                                    <Stack
                                        key={item.name}
                                        flexDirection="row"
                                        gap={2}
                                    >
                                        <Box
                                            component="img"
                                            src="/assets/icons/award_star.svg"
                                            alt="award_star"
                                        />
                                        <Stack gap={0.25}>
                                            <Typography variant="h5">
                                                {item.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{ opacity: 0.7 }}
                                            >
                                                {item.info}
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                ))}
                        </Stack>
                    </Stack>
                </Container>
            )}

            <Dialog
                open={contentShow}
                onClose={handleContentShow}
                PaperProps={{
                    style: {
                        padding: theme.spacing(3),
                        borderRadius: theme.spacing(2),
                        background: theme.palette.primary.dark,
                    },
                }}
            >
                {/* // TODO: Add content from api */}
                <Stack flexDirection="row" justifyContent="space-between">
                    <Typography variant="h4">Activity Management</Typography>
                    <IconButton onClick={handleContentShow}>
                        <Close />
                    </IconButton>
                </Stack>
                <Typography sx={{ opacity: 0.5, mt: 2 }}>
                    Considerations for this score are...
                </Typography>
                <Box>
                    <Typography sx={{ py: 1 }}>
                        Number of policies / SIP sold vs target.
                    </Typography>
                    <Divider />
                </Box>
                <Box>
                    <Typography sx={{ py: 1 }}>
                        Number of client created (KYC)
                    </Typography>
                    <Divider />
                </Box>
                <Box>
                    <Typography sx={{ py: 1 }}>
                        Cold lead to warm lead (client creation) to conversion
                        rate
                    </Typography>
                </Box>
            </Dialog>
        </AgentProfilePerformanceTierStyles>
    )
}

const AgentProfilePerformanceTierStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(0.5),
    },
    [`& .${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: '#1B4753',
    },
    '.MuiLinearProgress-root': {
        borderRadius: 20,
        height: '8px',
    },
    '.MuiSlider-track': {
        height: '16px',
    },
    '.MuiSlider-rail': {
        height: '16px',
    },
    '.MuiSlider-mark': {
        height: '16px',
        backgroundColor: '#33BADD',
    },
    '.MuiSlider-mark:nth-child(3)': {
        display: 'none',
    },
    '.MuiSlider-thumb': { display: 'none' },
    '.no-background-menu': {
        textTransform: 'inherit',
        color: 'white',
        fontSize: '1.2em',
        padding: 0,
        marginTop: theme.spacing(0.5),
    },
    '.performance-month-container': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing(1.5, 2),
        backgroundColor: theme.palette.primary.dark,
    },
}))
