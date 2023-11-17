import { ExpandLess, ExpandMore } from '@mui/icons-material'
import CloseIcon from '@mui/icons-material/Close'
import SearchIcon from '@mui/icons-material/Search'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Collapse,
    Container,
    Divider,
    FormControlLabel,
    FormGroup,
    IconButton,
    Input,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { Fragment, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { SumAssuredOptions, WaitingPeriodOptions } from '../health.constants'

export const HealthInsuranceFilters = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()

    const [isLabelExpanded, setIsLabelExpanded] = useState({
        isAssuredExpanded: false,
        isWaitingPeriodExpanded: false,
        isInsurerExpanded: false,
    })

    return (
        <Container sx={{ backgroundColor: theme.palette.background.default }}>
            <Header
                disableBack
                options={{
                    icon: {
                        secondary: <CloseIcon />,
                    },
                    iconAction: {
                        secondary: () => navigate(-1),
                    },
                    text: {
                        title: 'Filter - Indemnity Health Coverage',
                    },
                }}
            />

            <Box sx={{ marginTop: 3 }}>
                <Typography
                    variant="caption"
                    fontSize={14}
                    fontWeight={700}
                    lineHeight={2}
                >
                    Sum Assured
                </Typography>
                <Card
                    sx={{
                        borderRadius: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        background: theme.palette.primary.main,
                    }}
                >
                    <Stack
                        sx={{
                            px: 2,
                            py: 1,
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 0,
                            alignItems: 'center',
                        }}
                    >
                        <Typography
                            variant="caption"
                            fontWeight="normal"
                            flex={1}
                            fontSize={16}
                        >
                            Any
                        </Typography>
                        <Stack direction="row" alignItems="center">
                            <IconButton
                                onClick={() => {
                                    setIsLabelExpanded((prevState) => ({
                                        ...prevState,
                                        isAssuredExpanded:
                                            !isLabelExpanded.isAssuredExpanded,
                                    }))
                                }}
                            >
                                {isLabelExpanded.isAssuredExpanded ? (
                                    <ExpandLess />
                                ) : (
                                    <ExpandMore />
                                )}
                            </IconButton>
                        </Stack>
                    </Stack>
                    <Collapse in={isLabelExpanded.isAssuredExpanded}>
                        <Stack px={2} py={1}>
                            <RadioGroup sx={{ gap: 1 }} name="lifeStage">
                                {SumAssuredOptions.map((option, index) => (
                                    <Fragment key={option}>
                                        {index !== 0 ? <Divider /> : null}
                                        <Stack direction="row" gap={0}>
                                            <FormControlLabel
                                                value={option}
                                                control={
                                                    <Radio color="secondary" />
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

            {isLabelExpanded.isAssuredExpanded ? null : (
                <Box sx={{ marginTop: 3 }}>
                    <Typography
                        variant="caption"
                        fontSize={14}
                        fontWeight={700}
                        lineHeight={2}
                    >
                        Waiting Period
                    </Typography>
                    <Card
                        sx={{
                            borderRadius: 4,
                            display: 'flex',
                            flexDirection: 'column',
                            background: theme.palette.primary.main,
                        }}
                    >
                        <Stack
                            sx={{
                                px: 2,
                                py: 1,
                                display: 'flex',
                                flexDirection: 'row',
                                gap: 0,
                                alignItems: 'center',
                            }}
                        >
                            <Typography
                                variant="caption"
                                fontWeight="normal"
                                flex={1}
                                fontSize={16}
                            >
                                Any
                            </Typography>
                            <Stack direction="row" alignItems="center">
                                <IconButton
                                    onClick={() => {
                                        setIsLabelExpanded((prevState) => ({
                                            ...prevState,
                                            isWaitingPeriodExpanded:
                                                !isLabelExpanded.isWaitingPeriodExpanded,
                                        }))
                                    }}
                                >
                                    {isLabelExpanded.isWaitingPeriodExpanded ? (
                                        <ExpandLess />
                                    ) : (
                                        <ExpandMore />
                                    )}
                                </IconButton>
                            </Stack>
                        </Stack>
                        <Collapse in={isLabelExpanded.isWaitingPeriodExpanded}>
                            <Stack px={2} py={1}>
                                <RadioGroup sx={{ gap: 1 }} name="lifeStage">
                                    {WaitingPeriodOptions.map(
                                        (option, index) => (
                                            <Fragment key={option}>
                                                {index !== 0 ? (
                                                    <Divider />
                                                ) : null}
                                                <Stack direction="row" gap={0}>
                                                    <FormControlLabel
                                                        value={option}
                                                        control={
                                                            <Radio color="secondary" />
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
                    <Typography
                        variant="caption"
                        fontSize={14}
                        fontWeight={700}
                        lineHeight={2}
                    >
                        Insurer
                    </Typography>
                    <Card
                        sx={{
                            borderRadius: 4,
                            display: 'flex',
                            flexDirection: 'column',
                            background: theme.palette.primary.main,
                        }}
                    >
                        <Stack
                            sx={{
                                px: 2,
                                py: 1,
                                display: 'flex',
                                flexDirection: 'row',
                                gap: 0,
                                alignItems: 'center',
                            }}
                        >
                            {/* <Typography
                                variant="caption"
                                fontWeight="normal"
                                flex={1}
                                fontSize={16}
                            >
                                Any
                            </Typography> */}
                            <Input />
                            <Stack direction="row" alignItems="center">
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
                        </Stack>
                        <Collapse in={isLabelExpanded.isInsurerExpanded}>
                            <Stack px={2} py={1}>
                                <FormGroup sx={{ gap: 1 }}>
                                    {WaitingPeriodOptions.map(
                                        (option, index) => (
                                            <Fragment key={option}>
                                                {index !== 0 ? (
                                                    <Divider />
                                                ) : null}
                                                <Stack direction="row" gap={0}>
                                                    <FormControlLabel
                                                        value={option}
                                                        control={
                                                            <Checkbox color="secondary" />
                                                        }
                                                        sx={{
                                                            '& .MuiButtonBase-root':
                                                                {
                                                                    color: '#FFF',
                                                                },
                                                        }}
                                                        label={option}
                                                    />
                                                </Stack>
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
            <Stack
                sx={{
                    gap: 1.5,
                    position: isDesktop ? 'relative' : 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: isDesktop ? '' : '#000',
                    padding: 2,
                    justifyContent: isDesktop ? 'flex-end' : 'center',
                    marginTop: isDesktop ? 2 : 0,
                    alignItems: 'center',
                    flexDirection: 'row',
                }}
            >
                <Button
                    sx={{
                        flex: 1,
                        fontSize: 14,
                    }}
                    variant="text"
                    color="secondary"
                >
                    Reset Filters
                </Button>
                <Button sx={{ flex: 1 }} variant="contained" color="info">
                    See Results
                </Button>
            </Stack>
        </Container>
    )
}
