import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Tab } from '@mui/material'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { CashlessGarages } from './CashlessGarages'
import { PremiumBreakup } from './PremiumBreakup'

export const PlanDetails = () => {
    const location = useLocation()
    const { offer } = location.state || {}
    const navigate = useNavigate()
    const [tabValue, setTabValue] = useState('PB')
    const handleTabChange = (event: React.SyntheticEvent, newValue: string) =>
        setTabValue(newValue)
    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Plan Details',
                        subtitle: `${offer?.companyName ?? ''}`,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <TabContext value={tabValue}>
                <Box>
                    <TabList
                        onChange={handleTabChange}
                        textColor="secondary"
                        TabIndicatorProps={{
                            sx: {
                                color: 'common.white',
                                borderColor: 'common.white',
                                height: 5,
                            },
                        }}
                        sx={{
                            '.MuiTabs-flexContainer': {
                                gap: 2,
                                pt: 1,
                                pb: 1,
                                // backgroundColor: 'primary.dark',
                            },
                            ' .MuiTab-root': {
                                textTransform: 'inherit',
                                color: 'common.white',
                                flex: 1,
                                fontSize: 16,
                                p: 1,
                            },
                        }}
                    >
                        <Tab
                            sx={{
                                fontWeight: tabValue === 'PB' ? 700 : 400,
                            }}
                            label="Premium Breakup"
                            value="PB"
                        />
                        <Tab
                            sx={{
                                fontWeight: tabValue === 'CG' ? 700 : 400,
                            }}
                            label="Cashless Garages"
                            value="CG"
                        />
                    </TabList>
                </Box>
                <TabPanel value="PB" sx={{ p: 0 }}>
                    <PremiumBreakup />
                </TabPanel>
                <TabPanel value="CG">
                    <CashlessGarages />
                </TabPanel>
            </TabContext>
        </>
    )
}
