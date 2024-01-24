import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Tab, alpha, useTheme } from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { OngoingLeads, StartNew } from '.'
import { useSell } from '..'

export type SellTabs = 'ONGOING' | 'STARTNEW'
export function Sell() {
    const [value, setValue] = useState<SellTabs>('ONGOING')
    const theme = useTheme()

    const handleChange = (event: React.SyntheticEvent, newValue: SellTabs) => {
        setValue(newValue)
    }
    const { formattedLeads, newStartLeads, form } = useSell()
    return (
        <TabContext value={value}>
            <TabList
                onChange={handleChange}
                TabIndicatorProps={{
                    sx: {
                        backgroundColor: 'common.white',
                        height: 5,
                    },
                }}
                sx={{
                    '.MuiTabs-flexContainer': {
                        gap: 2,
                        pt: 0.5,
                        backgroundColor: 'transparent',
                        borderBottom: `3px solid ${alpha(
                            theme.palette.common.white,
                            0.5
                        )}`,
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
                <Tab
                    sx={{
                        fontWeight: value === 'ONGOING' ? 800 : 400,
                        color: 'common.white',
                    }}
                    label="Ongoing Leads"
                    value="ONGOING"
                />
                <Tab
                    sx={{
                        fontWeight: value === 'STARTNEW' ? 800 : 400,
                        color: 'common.white',
                    }}
                    label="Start New"
                    value="STARTNEW"
                />
            </TabList>
            <FormProvider {...form}>
                <TabPanel sx={{ p: 0 }} value="ONGOING">
                    <OngoingLeads formattedLeads={formattedLeads} />
                </TabPanel>
                <TabPanel sx={{ p: 0 }} value="STARTNEW">
                    <StartNew newStartLeads={newStartLeads} />
                </TabPanel>
            </FormProvider>
        </TabContext>
    )
}
