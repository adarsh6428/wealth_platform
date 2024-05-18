import { yupResolver } from '@hookform/resolvers/yup'
import {
    Box,
    Button,
    Collapse,
    Container,
    Stack,
    Switch,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { DropDown, Header } from 'src/components'
import { yup } from 'src/utilities'

export const AgentGenerateNewReport = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const [isAutoGenerateOpen, setIsAutoGenerateOpen] = useState<boolean>(false)
    const [isAutoGenerateRequested, setIsAutoGenerateRequested] =
        useState<boolean>(false)

    const handleAutoGenerateChange = () => {
        setIsAutoGenerateOpen(!isAutoGenerateOpen)
    }

    const handleAutoGenerateReqChange = () => {
        setIsAutoGenerateRequested(!isAutoGenerateRequested)
    }

    const form = useForm({
        resolver: yupResolver(
            yup.object({
                reportType: yup.string(),
                tenure: yup.string(),
                filter1: yup.string(),
                filter2: yup.string(),
                AGFrequency: yup.string(),
                AGDate: yup.string(),
            })
        ),
        defaultValues: {
            reportType: '',
            tenure: '',
            filter1: '',
            filter2: '',
            AGFrequency: '',
            AGDate: '',
        },
    })

    return (
        <AgentGenerateNewReportStyles>
            <Header
                options={{
                    text: {
                        title: 'Generate New Report',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Container>
                <FormProvider {...form}>
                    <DropDown
                        label="Report Type"
                        name="reportType"
                        placeholder="Select Report Type"
                        options={[
                            {
                                label: 'Report Type1',
                                value: 'type1',
                            },
                            {
                                label: 'Report Type2',
                                value: 'type2',
                            },
                            {
                                label: 'Report Type3',
                                value: 'type3',
                            },
                            {
                                label: 'Report Type4',
                                value: 'type4',
                            },
                            {
                                label: 'Report Type5',
                                value: 'type5',
                            },
                            {
                                label: 'Report Type6',
                                value: 'type6',
                            },
                        ]}
                    />
                    <DropDown
                        label="Tenure"
                        name="tenure"
                        placeholder="Select Tenure"
                        options={[
                            { label: '1 Year', value: 1 },
                            { label: '2 Year', value: 2 },
                            { label: '3 Year', value: 3 },
                            { label: '4 Year', value: 4 },
                            { label: '5 Year', value: 5 },
                        ]}
                    />

                    {form.watch('reportType') && form.watch('tenure') && (
                        <>
                            <Typography variant="h5" sx={{ mt: 3 }}>
                                Advanced Filters
                            </Typography>
                            <DropDown
                                label="Filter 1"
                                name="filter1"
                                placeholder="Select Filter 1"
                                options={[
                                    { label: 'Filter 1', value: 1 },
                                    { label: 'Filter 2', value: 2 },
                                    { label: 'Filter 3', value: 3 },
                                ]}
                            />
                            <DropDown
                                label="Filter 2"
                                name="filter2"
                                placeholder="Select Filter 2"
                                options={[
                                    { label: 'Filter 1', value: 1 },
                                    { label: 'Filter 2', value: 2 },
                                    { label: 'Filter 3', value: 3 },
                                ]}
                            />
                            <Box className="auto-generate-container">
                                <Stack className="switch-container">
                                    <Typography variant="h5">
                                        Auto-generate available!
                                    </Typography>
                                    <Switch
                                        onChange={handleAutoGenerateChange}
                                    />
                                </Stack>
                                <Collapse in={isAutoGenerateOpen}>
                                    <Stack gap={1}>
                                        {isAutoGenerateRequested && (
                                            <>
                                                <Typography variant="body1">
                                                    Auto-generates{' '}
                                                    {form.getValues(
                                                        'AGFrequency'
                                                    )}
                                                    ly on{' '}
                                                    {form.getValues('AGDate')}{' '}
                                                    day of the{' '}
                                                    {form.getValues(
                                                        'AGFrequency'
                                                    )}
                                                    .
                                                </Typography>
                                                <Button
                                                    fullWidth
                                                    variant="contained"
                                                    onClick={
                                                        handleAutoGenerateReqChange
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                            </>
                                        )}
                                        {!isAutoGenerateRequested && (
                                            <>
                                                <DropDown
                                                    label="Auto Generate Frequency"
                                                    name="AGFrequency"
                                                    placeholder="Auto Generate Frequency"
                                                    options={[
                                                        {
                                                            label: 'Weekly',
                                                            value: 'week',
                                                        },
                                                        {
                                                            label: 'Monthly',
                                                            value: 'month',
                                                        },
                                                        {
                                                            label: 'Yearly',
                                                            value: 'year',
                                                        },
                                                    ]}
                                                />
                                                <DropDown
                                                    label="Auto Generate Date"
                                                    name="AGDate"
                                                    placeholder="Auto Generate Date"
                                                    options={[
                                                        {
                                                            label: '1st',
                                                            value: '1',
                                                        },
                                                        {
                                                            label: '2nd',
                                                            value: '2',
                                                        },
                                                        {
                                                            label: '3rd',
                                                            value: '3',
                                                        },
                                                        {
                                                            label: '4th',
                                                            value: '4',
                                                        },
                                                        {
                                                            label: '5th',
                                                            value: '5',
                                                        },
                                                    ]}
                                                />
                                                <Button
                                                    variant="contained"
                                                    onClick={
                                                        handleAutoGenerateReqChange
                                                    }
                                                >
                                                    CONFIRM AUTO-GENERATION
                                                </Button>
                                            </>
                                        )}
                                    </Stack>
                                </Collapse>
                            </Box>

                            <Stack className="footer-buttons">
                                <Button
                                    sx={{
                                        flex: 1,
                                        fontSize: 14,
                                        color: theme.palette.common.white,
                                    }}
                                    variant="text"
                                >
                                    Share
                                </Button>
                                <Button
                                    sx={{
                                        flex: 1,
                                        backgroundColor: 'info.dark',
                                    }}
                                    variant="contained"
                                >
                                    Download
                                </Button>
                            </Stack>
                        </>
                    )}
                </FormProvider>
            </Container>
        </AgentGenerateNewReportStyles>
    )
}

const AgentGenerateNewReportStyles = styled(Box)(({ theme }) => ({
    marginBottom: theme.spacing(10),
    '.auto-generate-container': {
        padding: theme.spacing(2),
        marginTop: theme.spacing(3),
        borderRadius: theme.spacing(1),
        background: theme.palette.primary.dark,
        '& .switch-container': {
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
        },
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
