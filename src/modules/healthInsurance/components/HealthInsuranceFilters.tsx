import { Close, ExpandLess, ExpandMore } from '@mui/icons-material'
import SearchIcon from '@mui/icons-material/Search'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Collapse,
    Dialog,
    DialogTitle,
    Divider,
    FormControlLabel,
    FormGroup,
    IconButton,
    OutlinedInput,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { Fragment, useState } from 'react'
import { DarkPaper, InputWrapper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useHealthContext } from 'src/providers/health'
import {
    InsurerFilterOptions,
    SumAssuredOptions,
    WaitingPeriodOptions,
} from '../health.constants'

interface HealthInsuranceFilterProps {
    onCloseDialog: () => void
}

export const HealthInsuranceFilters: React.FC<HealthInsuranceFilterProps> = ({
    onCloseDialog,
}) => {
    const theme = useTheme()
    const { isMobile, isDesktop } = useViewPort()
    const [insuredFilterSearchText, setInsuredFilterSearchText] =
        useState<string>('Any')
    const { healthCoverageSelection } = useHealthContext()

    const [isLabelExpanded, setIsLabelExpanded] = useState({
        isAssuredExpanded: false,
        isWaitingPeriodExpanded: false,
        isInsurerExpanded: false,
    })

    const [filterValues, setFilterValues] = useState({
        sumAssured: 'Any',
        waitingPeriod: 'Any',
        insurer: ['Any'],
    })

    const handleResetValues = () => {
        setFilterValues(() => ({
            sumAssured: 'Any',
            waitingPeriod: 'Any',
            insurer: ['Any'],
        }))
    }

    const handleInsuredFilterSearchText = (event: {
        target: { value: string }
    }) => {
        const inputValue = event.target.value
        setInsuredFilterSearchText(inputValue)
    }

    const handleFilterCheckboxChange = (
        event: React.ChangeEvent<HTMLInputElement>,
        option: string
    ) => {
        setFilterValues((prevValues) => {
            let updatedInsurer
            if (event.target.checked) {
                updatedInsurer = [...prevValues.insurer, option]
            } else {
                updatedInsurer = prevValues.insurer.filter(
                    (insurerOption) => insurerOption !== option
                )
            }

            return {
                ...prevValues,
                insurer: updatedInsurer,
            }
        })
    }

    const handleFilterSearchInsuredGroup = InsurerFilterOptions.filter(
        (insure) =>
            insure.toLowerCase().includes(insuredFilterSearchText.toLowerCase())
    )

    return (
        <Dialog
            fullWidth
            PaperComponent={DarkPaper}
            maxWidth="md"
            fullScreen={isMobile}
            open
            onClose={onCloseDialog}
            sx={{
                '& .MuiDialog-paper': { margin: '0', height: '100%' },
                paddingBottom: isDesktop ? '0' : '72px',
            }}
        >
            <DialogTitle
                component={Stack}
                direction="row"
                alignItems="center"
                gap={2}
                justifyContent="flex-end"
                position="sticky"
                top={0}
                zIndex={100}
                sx={{
                    p: 1,
                    backgroundColor: theme.palette.common.black,
                }}
                border={0}
            >
                <Typography variant="h6" flex={1} className="text-content">
                    Filter - {healthCoverageSelection} Health Coverage
                </Typography>

                <IconButton onClick={() => onCloseDialog()}>
                    <Close />
                </IconButton>
            </DialogTitle>
            <HealthFilterStyle>
                <Box sx={{ marginTop: 2 }}>
                    <Typography variant="caption" className="filter-title">
                        Sum Assured
                    </Typography>
                    <Card className="collapse-card">
                        <Stack
                            className="collapse-flex"
                            onClick={() => {
                                setIsLabelExpanded((prevState) => ({
                                    ...prevState,
                                    isAssuredExpanded:
                                        !isLabelExpanded.isAssuredExpanded,
                                }))
                            }}
                        >
                            <Typography
                                variant="caption"
                                className="filter-input-label"
                            >
                                {filterValues.sumAssured}
                            </Typography>
                            <Stack
                                sx={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                }}
                            >
                                <IconButton>
                                    {isLabelExpanded.isAssuredExpanded ? (
                                        <ExpandLess />
                                    ) : (
                                        <ExpandMore />
                                    )}
                                </IconButton>
                            </Stack>
                        </Stack>
                        <Collapse in={isLabelExpanded.isAssuredExpanded}>
                            <Stack sx={{ px: 2, py: 1 }}>
                                <RadioGroup sx={{ gap: 1 }} name="lifeStage">
                                    {SumAssuredOptions.map((option, index) => (
                                        <Fragment key={option}>
                                            {index !== 0 ? <Divider /> : null}
                                            <Stack
                                                sx={{
                                                    flexDirection: 'row',
                                                    gap: 0,
                                                }}
                                            >
                                                <FormControlLabel
                                                    value={option}
                                                    control={
                                                        <Radio
                                                            color="secondary"
                                                            checked={
                                                                filterValues.sumAssured ===
                                                                option
                                                            }
                                                        />
                                                    }
                                                    sx={{
                                                        '& .MuiButtonBase-root':
                                                            {
                                                                color: 'common.white',
                                                            },
                                                    }}
                                                    onChange={() =>
                                                        setFilterValues(
                                                            (prevState) => ({
                                                                ...prevState,
                                                                sumAssured:
                                                                    option,
                                                            })
                                                        )
                                                    }
                                                    label={option}
                                                />
                                            </Stack>
                                        </Fragment>
                                    ))}
                                </RadioGroup>
                            </Stack>
                        </Collapse>
                    </Card>
                </Box>

                {filterValues.sumAssured === 'Choose Yours (Enter Value)' ? (
                    <Box sx={{ marginTop: 4 }}>
                        <InputWrapper fullWidth>
                            <OutlinedInput
                                type="text"
                                sx={{
                                    backgroundColor: 'background.paper',
                                    marginLeft: '20px',
                                }}
                                value="25,00,000"
                            />
                        </InputWrapper>
                    </Box>
                ) : null}

                {isLabelExpanded.isAssuredExpanded ? null : (
                    <Box sx={{ marginTop: 3 }}>
                        <Typography variant="caption" className="filter-title">
                            Waiting Period
                        </Typography>
                        <Card className="collapse-card">
                            <Stack
                                className="collapse-flex"
                                onClick={() => {
                                    setIsLabelExpanded((prevState) => ({
                                        ...prevState,
                                        isWaitingPeriodExpanded:
                                            !isLabelExpanded.isWaitingPeriodExpanded,
                                    }))
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    className="filter-input-label"
                                >
                                    {filterValues.waitingPeriod}
                                </Typography>
                                <Stack
                                    sx={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                    }}
                                >
                                    <IconButton>
                                        {isLabelExpanded.isWaitingPeriodExpanded ? (
                                            <ExpandLess />
                                        ) : (
                                            <ExpandMore />
                                        )}
                                    </IconButton>
                                </Stack>
                            </Stack>
                            <Collapse
                                in={isLabelExpanded.isWaitingPeriodExpanded}
                            >
                                <Stack sx={{ px: 2, py: 1 }}>
                                    <RadioGroup
                                        sx={{ gap: 1 }}
                                        name="lifeStage"
                                    >
                                        {WaitingPeriodOptions.map(
                                            (option, index) => (
                                                <Fragment key={option}>
                                                    {index !== 0 ? (
                                                        <Divider
                                                            sx={{
                                                                background:
                                                                    theme
                                                                        .palette
                                                                        .divider,
                                                            }}
                                                        />
                                                    ) : null}
                                                    <Stack
                                                        sx={{
                                                            flexDirection:
                                                                'row',
                                                            gap: 0,
                                                        }}
                                                    >
                                                        <FormControlLabel
                                                            value={option}
                                                            control={
                                                                <Radio
                                                                    color="secondary"
                                                                    checked={
                                                                        filterValues.waitingPeriod ===
                                                                        option
                                                                    }
                                                                />
                                                            }
                                                            sx={{
                                                                '& .MuiButtonBase-root':
                                                                    {
                                                                        color: 'common.white',
                                                                    },
                                                            }}
                                                            onChange={() =>
                                                                setFilterValues(
                                                                    (
                                                                        prevState
                                                                    ) => ({
                                                                        ...prevState,
                                                                        waitingPeriod:
                                                                            option,
                                                                    })
                                                                )
                                                            }
                                                            label={option}
                                                        />
                                                    </Stack>
                                                </Fragment>
                                            )
                                        )}
                                    </RadioGroup>
                                </Stack>
                            </Collapse>
                        </Card>
                    </Box>
                )}

                {isLabelExpanded.isAssuredExpanded ||
                isLabelExpanded.isWaitingPeriodExpanded ? null : (
                    <Box sx={{ marginTop: 3 }}>
                        <Typography variant="caption" className="filter-title">
                            Insurer
                        </Typography>
                        <Card className="collapse-card">
                            <Stack className="collapse-flex">
                                <InputWrapper fullWidth>
                                    <OutlinedInput
                                        type="text"
                                        sx={{
                                            backgroundColor:
                                                theme.palette.background.paper,
                                            border: 'none',
                                            '& input': {
                                                px: 0,
                                                py: 0.5,
                                            },
                                            '& .MuiOutlinedInput-notchedOutline':
                                                {
                                                    border: 'none',
                                                },
                                        }}
                                        value={insuredFilterSearchText}
                                        onChange={(event) =>
                                            handleInsuredFilterSearchText(event)
                                        }
                                    />
                                </InputWrapper>
                                <IconButton
                                    onClick={() => {
                                        setIsLabelExpanded((prevState) => ({
                                            ...prevState,
                                            isInsurerExpanded:
                                                !isLabelExpanded.isInsurerExpanded,
                                        }))
                                    }}
                                >
                                    <SearchIcon />
                                </IconButton>
                            </Stack>
                            <Collapse in={isLabelExpanded.isInsurerExpanded}>
                                <Stack sx={{ px: 2, py: 1 }}>
                                    <FormGroup sx={{ gap: 1 }}>
                                        {handleFilterSearchInsuredGroup.map(
                                            (option, index) => (
                                                <Fragment key={option}>
                                                    {index !== 0 ? (
                                                        <Divider
                                                            sx={{
                                                                background:
                                                                    theme
                                                                        .palette
                                                                        .divider,
                                                            }}
                                                        />
                                                    ) : null}

                                                    <FormControlLabel
                                                        value={option}
                                                        control={
                                                            <Checkbox
                                                                checked={filterValues.insurer.includes(
                                                                    option
                                                                )}
                                                                onChange={(
                                                                    event: React.ChangeEvent<HTMLInputElement>
                                                                ) =>
                                                                    handleFilterCheckboxChange(
                                                                        event,
                                                                        option
                                                                    )
                                                                }
                                                                color="secondary"
                                                            />
                                                        }
                                                        sx={{
                                                            '& .MuiButtonBase-root':
                                                                {
                                                                    color: 'common.white',
                                                                },
                                                        }}
                                                        label={option}
                                                    />
                                                </Fragment>
                                            )
                                        )}
                                    </FormGroup>
                                </Stack>
                            </Collapse>
                        </Card>
                    </Box>
                )}

                {/* Filter Buttons */}
                <Stack className="footer-buttons">
                    <Button
                        sx={{
                            flex: 1,
                            fontSize: 14,
                            color: theme.palette.common.white,
                        }}
                        variant="text"
                        onClick={() => handleResetValues()}
                    >
                        Reset Filters
                    </Button>
                    <Button
                        sx={{ flex: 1, backgroundColor: 'common.info.dark' }}
                        variant="contained"
                        onClick={() => onCloseDialog()}
                    >
                        See Results
                    </Button>
                </Stack>
            </HealthFilterStyle>
        </Dialog>
    )
}

const HealthFilterStyle = styled(Box)(({ theme }) => ({
    padding: theme.spacing(2),
    '.filter-title': {
        fontSize: '14px',
        fontWeight: '700',
        lineHeight: theme.spacing(2),
    },
    '.collapse-card': {
        borderRadius: theme.spacing(1),
        display: 'flex',
        flexDirection: 'column',
    },
    '.collapse-flex': {
        padding: '8px 16px 8px 16px',
        display: 'flex',
        flexDirection: 'row',
        gap: 0,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    '.filter-input-label': {
        fontWeight: 'normal',
        flex: 1,
        fontSize: '16px',
    },
    '.footer-buttons': {
        background: theme.palette.common.black,
        gap: theme.spacing(1.5),
        bottom: 0,
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        alignItems: 'center',
        flexDirection: 'row',
        position: 'fixed',
        justifyContent: 'center',
        marginTop: 0,
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            justifyContent: 'flex-end',
            marginTop: theme.spacing(2),
        },
    },
}))
