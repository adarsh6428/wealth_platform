import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Grid, Stack, Tab, Typography, useTheme } from '@mui/material'
import { useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
    dummyInsuranceBusinessGraphData,
    insuranceBusiness,
} from '../dummyData'
import { backgroundGradient } from '../helper.agentManager'
import { BusinessCard } from './BusinessCard'

enum BusinessTab {
    NewBusiness = 'newBusiness',
    RenewalBusiness = 'renewalBusiness',
}

export const AgentMangerInsuranceBusiness = () => {
    const theme = useTheme()
    const [tabValue, setTabValue] = useState<BusinessTab>(
        BusinessTab.NewBusiness
    )
    const handleTabChange = (
        event: React.SyntheticEvent,
        newValue: BusinessTab
    ) => {
        setTabValue(newValue)
    }
    return (
        <>
            <Typography fontSize={36} fontWeight={900}>
                Insurance Business
            </Typography>
            <TabContext value={tabValue}>
                <TabList
                    onChange={handleTabChange}
                    TabIndicatorProps={{
                        sx: {
                            backgroundColor: 'common.lightThemeBlue',
                            height: 5,
                        },
                    }}
                    sx={{
                        '.MuiTabs-flexContainer': {
                            gap: 2,
                            pt: 0.5,
                            backgroundColor: 'transparent',
                            borderBottom: `1px solid ${theme.palette.common.lightThemeBlue}`,
                        },
                        ' .MuiTab-root': {
                            textTransform: 'inherit',
                            color: `${theme.palette.common.white} !important`,
                            flex: 1,
                            fontSize: 16,
                            p: 1,
                        },
                    }}
                >
                    <Tab label="New Business" value={BusinessTab.NewBusiness} />
                    <Tab
                        label="Renewal Business"
                        value={BusinessTab.RenewalBusiness}
                    />
                </TabList>
                <TabPanel sx={{ p: 0 }} value={BusinessTab.NewBusiness}>
                    <Stack gap={3}>
                        <Grid container spacing={3}>
                            {insuranceBusiness.map(
                                ({ label, details }, index) => (
                                    <Grid
                                        item
                                        component={Stack}
                                        direction="column"
                                        xs={12}
                                        md={4}
                                        key={label}
                                        gap={1}
                                        width="100%"
                                        order={{ xs: index + 1, md: 'unset' }}
                                    >
                                        <Typography variant="h4">
                                            {label}
                                        </Typography>
                                        <BusinessCard {...details} />
                                    </Grid>
                                )
                            )}
                            {dummyInsuranceBusinessGraphData.map(
                                (item, index) => (
                                    <Grid
                                        item
                                        component={Stack}
                                        direction="column"
                                        gap={2}
                                        flex={1}
                                        xs={12}
                                        md={4}
                                        key={item.label}
                                        order={{ xs: index + 1, md: 'unset' }}
                                    >
                                        <Stack
                                            direction="row"
                                            gap={1}
                                            width="100%"
                                            minHeight={350}
                                            bgcolor="background.paper"
                                            borderRadius={4}
                                            alignItems="center"
                                            p={2}
                                        >
                                            <Line
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                }}
                                                options={{
                                                    maintainAspectRatio: false,
                                                    scales: {
                                                        x: {
                                                            display: true,
                                                            title: {
                                                                display: true,
                                                                text: 'Months',
                                                            },
                                                        },
                                                        y: {
                                                            display: true,
                                                            title: {
                                                                display: true,
                                                                text: item.graphYLabel,
                                                            },
                                                        },
                                                    },
                                                    plugins: {
                                                        legend: {
                                                            display: true,
                                                            position: 'top',
                                                            labels: {
                                                                pointStyle:
                                                                    'circle',
                                                                usePointStyle:
                                                                    true,
                                                            },
                                                        },
                                                        annotation: {
                                                            annotations: [
                                                                {
                                                                    type: 'line' as const,
                                                                    borderColor: `${theme.palette.common.incomeLeft}`,
                                                                    borderWidth: 2,
                                                                    yMin: item.target,
                                                                    yMax: item.target,
                                                                    label: {
                                                                        display:
                                                                            true,
                                                                        content:
                                                                            'TARGET',
                                                                        backgroundColor:
                                                                            'transparent',
                                                                        position:
                                                                            'end',
                                                                        yAdjust:
                                                                            -6,
                                                                    },
                                                                },
                                                            ],
                                                        },
                                                    },
                                                }}
                                                data={{
                                                    labels: [
                                                        'Jan',
                                                        'Feb',
                                                        'Mar',
                                                        'Apr',
                                                        'May',
                                                        'Jun',
                                                    ],
                                                    datasets: [
                                                        {
                                                            label: 'Logins',
                                                            data: item.loginData,
                                                            fill: true,
                                                            borderColor: `${theme.palette.common.incomeLeft}`,
                                                            tension: 0,
                                                            pointRadius: 1,
                                                            borderWidth: 1.5,
                                                            backgroundColor:
                                                                backgroundGradient,
                                                        },
                                                        {
                                                            label: 'Insurance',
                                                            data: item.insuranceData,
                                                            fill: true,
                                                            borderColor: `${theme.palette.common.warning}`,
                                                            tension: 0,
                                                            pointRadius: 1,
                                                            borderWidth: 1.5,
                                                            backgroundColor:
                                                                backgroundGradient,
                                                        },
                                                    ],
                                                }}
                                            />
                                        </Stack>
                                    </Grid>
                                )
                            )}
                        </Grid>
                    </Stack>
                </TabPanel>
                <TabPanel sx={{ p: 0 }} value={BusinessTab.RenewalBusiness}>
                    <Stack gap={3}>
                        <Grid container spacing={3}>
                            {insuranceBusiness.map(
                                ({ label, details }, index) => (
                                    <Grid
                                        item
                                        component={Stack}
                                        direction="column"
                                        xs={12}
                                        md={4}
                                        key={label}
                                        gap={1}
                                        width="100%"
                                        order={{ xs: index + 1, md: 'unset' }}
                                    >
                                        <Typography variant="h4">
                                            {label}
                                        </Typography>
                                        <BusinessCard {...details} />
                                    </Grid>
                                )
                            )}
                            {dummyInsuranceBusinessGraphData.map(
                                (item, index) => (
                                    <Grid
                                        item
                                        component={Stack}
                                        direction="column"
                                        gap={2}
                                        flex={1}
                                        xs={12}
                                        md={4}
                                        key={item.label}
                                        order={{ xs: index + 1, md: 'unset' }}
                                    >
                                        <Stack
                                            direction="row"
                                            gap={1}
                                            width="100%"
                                            minHeight={350}
                                            bgcolor="background.paper"
                                            borderRadius={4}
                                            alignItems="center"
                                            p={2}
                                        >
                                            <Line
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                }}
                                                options={{
                                                    maintainAspectRatio: false,
                                                    scales: {
                                                        x: {
                                                            display: true,
                                                            title: {
                                                                display: true,
                                                                text: 'Months',
                                                            },
                                                        },
                                                        y: {
                                                            display: true,
                                                            title: {
                                                                display: true,
                                                                text: item.graphYLabel,
                                                            },
                                                        },
                                                    },
                                                    plugins: {
                                                        legend: {
                                                            display: true,
                                                            position: 'top',
                                                            labels: {
                                                                pointStyle:
                                                                    'circle',
                                                                usePointStyle:
                                                                    true,
                                                            },
                                                        },
                                                        annotation: {
                                                            annotations: [
                                                                {
                                                                    type: 'line' as const,
                                                                    borderColor: `${theme.palette.common.incomeLeft}`,
                                                                    borderWidth: 2,
                                                                    yMin: item.target,
                                                                    yMax: item.target,
                                                                    label: {
                                                                        display:
                                                                            true,
                                                                        content:
                                                                            'TARGET',
                                                                        backgroundColor:
                                                                            'transparent',
                                                                        position:
                                                                            'end',
                                                                        yAdjust:
                                                                            -6,
                                                                    },
                                                                },
                                                            ],
                                                        },
                                                    },
                                                }}
                                                data={{
                                                    labels: [
                                                        'Jan',
                                                        'Feb',
                                                        'Mar',
                                                        'Apr',
                                                        'May',
                                                        'Jun',
                                                    ],
                                                    datasets: [
                                                        {
                                                            label: 'Logins',
                                                            data: item.loginData,
                                                            fill: true,
                                                            borderColor: `${theme.palette.common.incomeLeft}`,
                                                            tension: 0,
                                                            pointRadius: 1,
                                                            borderWidth: 1.5,
                                                            backgroundColor:
                                                                backgroundGradient,
                                                        },
                                                        {
                                                            label: 'Insurance',
                                                            data: item.insuranceData,
                                                            fill: true,
                                                            borderColor: `${theme.palette.common.warning}`,
                                                            tension: 0,
                                                            pointRadius: 1,
                                                            borderWidth: 1.5,
                                                            backgroundColor:
                                                                backgroundGradient,
                                                        },
                                                    ],
                                                }}
                                            />
                                        </Stack>
                                    </Grid>
                                )
                            )}
                        </Grid>
                    </Stack>
                </TabPanel>
            </TabContext>
        </>
    )
}
