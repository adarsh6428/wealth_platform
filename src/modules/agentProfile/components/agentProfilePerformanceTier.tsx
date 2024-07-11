import { ArrowDropDownOutlined, Close, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Container,
    Divider,
    Drawer,
    IconButton,
    LinearProgress,
    Menu,
    MenuItem,
    Slider,
    Stack,
    Tooltip,
    Typography,
    alpha,
    linearProgressClasses,
    styled,
    tooltipClasses,
    useTheme,
} from '@mui/material'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { TBeltName, getPerformanceProgressBgColor } from 'src/utilities'
import { BeltStars, EditorChoiceIcon } from '.'
import { useAgentProfileBeltPerformance } from '../hooks'
import {
    dataForParams,
    performanceDataTierBenefits,
    performanceMarks,
} from '../hooks/PerformanceData.constant'

export const AgentProfilePerformanceTier = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()

    const {
        contentShow,
        apiBeltData,
        beltNameMap,
        agentDetails,
        currentMenuItem,
        currentParamInfo,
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

    const beltName = beltNameMap[currentMenuItem].name
    console.log(performanceMarks)

    useMemo(() => {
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

            {getUserProfilePerformance.isLoading ||
            getUserProfilePerformance.isFetching ? (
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
                                    {/* <Typography
                                        variant="caption"
                                        sx={{ opacity: 0.5 }}
                                    >
                                        {`Since ${format(new Date(agentDetails?.createdon ?? 0), 'd-MMM-yyyy')}`}
                                    </Typography> */}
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
                    <Box sx={{ pt: 2.5 }}>
                        <Box position="relative">
                            <Box
                                width="100%"
                                height={20}
                                sx={{
                                    color: alpha(
                                        theme.palette.common.white,
                                        0.5
                                    ),
                                }}
                            >
                                {performanceMarks.map((mark, index) => (
                                    <Typography
                                        key={mark.value}
                                        variant="body2"
                                        sx={{
                                            position: 'absolute',
                                            transform:
                                                index === 0
                                                    ? 'translateX(0%)'
                                                    : 'translateX(-50%)',
                                            left: `${mark.value}%`,
                                        }}
                                    >
                                        {`${mark.value}%`}
                                    </Typography>
                                ))}
                                <Typography
                                    variant="body2"
                                    sx={{
                                        position: 'absolute',
                                        transform: 'translateX(0%)',
                                        right: `0%`,
                                    }}
                                >
                                    100%
                                </Typography>
                            </Box>

                            <Slider
                                value={parseFloat(
                                    profilePerformanceRes
                                        ?.userPerformanceDetails
                                        .performanceValue ?? ''
                                )}
                                marks={performanceMarks}
                                aria-labelledby="discrete-slider"
                                valueLabelDisplay="auto"
                            />
                        </Box>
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
                                        <IconButton
                                            onClick={() =>
                                                handleContentShow(
                                                    item.parametername
                                                )
                                            }
                                            sx={{ p: 0 }}
                                        >
                                            <InfoOutlined
                                                sx={{ color: 'info.main' }}
                                            />
                                        </IconButton>
                                        <Typography textTransform="capitalize">
                                            {item.parametername}
                                        </Typography>
                                    </Stack>
                                    <Tooltip
                                        title={`${item.score} / ${item.total}`}
                                        placement="left"
                                        arrow
                                        disableFocusListener
                                        enterTouchDelay={0}
                                        slotProps={{
                                            popper: {
                                                sx: {
                                                    [`& .${tooltipClasses.arrow}`]:
                                                        {
                                                            color: 'common.darkBlue',
                                                        },
                                                    [`&.${tooltipClasses.popper}[data-popper-placement*="left"] .${tooltipClasses.tooltip}`]:
                                                        {
                                                            marginRight: 1,
                                                            backgroundColor:
                                                                'common.darkBlue',
                                                        },
                                                },
                                            },
                                        }}
                                    >
                                        <LinearProgress
                                            variant="determinate"
                                            value={
                                                item.score === 0 ||
                                                item.total === 0
                                                    ? 0
                                                    : (item.score /
                                                          item.total ?? 0) * 100
                                            }
                                            sx={{
                                                width: '100px',
                                                '& .MuiLinearProgress-bar': {
                                                    backgroundColor:
                                                        getPerformanceProgressBgColor(
                                                            item.score,
                                                            item.total
                                                        ),
                                                },
                                            }}
                                        />
                                    </Tooltip>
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
                            {performanceDataTierBenefits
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

            <Drawer
                open={contentShow}
                onClose={() => handleContentShow('')}
                anchor="right"
                PaperProps={{
                    sx: {
                        width: '100%',
                        maxWidth: isDesktop ? '480px' : '100%',
                    },
                }}
            >
                <Stack
                    sx={{
                        position: 'sticky',
                        top: 0,
                        padding: theme.spacing(2),
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: 'background.paper',
                    }}
                >
                    <Typography variant="h4">{currentParamInfo}</Typography>
                    <IconButton
                        sx={{ p: 0.5 }}
                        onClick={() => handleContentShow('')}
                    >
                        <Close />
                    </IconButton>
                </Stack>

                <Stack gap={4} px={2} mb={3}>
                    {dataForParams
                        .filter((item) => item.name === currentParamInfo)
                        .map((item) =>
                            item.contentSection.map((contentSection) => (
                                <Stack key={contentSection.heading} gap={2}>
                                    {contentSection.heading !== 'noHeading' ? (
                                        <Typography variant="h4">
                                            {contentSection.heading}
                                        </Typography>
                                    ) : null}

                                    <Stack gap={1.5}>
                                        {contentSection.content.map(
                                            (contentItem) => (
                                                <>
                                                    <Stack
                                                        key={contentItem.title}
                                                        gap={0.75}
                                                    >
                                                        {contentItem.title !==
                                                        'noTitle' ? (
                                                            <Typography variant="h6">
                                                                {
                                                                    contentItem.title
                                                                }
                                                            </Typography>
                                                        ) : null}

                                                        <Typography variant="body2">
                                                            {
                                                                contentItem.description
                                                            }
                                                        </Typography>
                                                    </Stack>
                                                    <Divider />
                                                </>
                                            )
                                        )}
                                    </Stack>
                                </Stack>
                            ))
                        )}
                </Stack>
            </Drawer>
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
    '.MuiSlider-mark:nth-of-type(3)': {
        display: 'none',
    },

    '.MuiSlider-markLabel': {
        transform: 'translateX(0)',
        color: theme.palette.common.white,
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
