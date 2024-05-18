import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Container, Tab, alpha, useTheme } from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { LoadingAnimation } from 'src/components'
import { OngoingLeads, StartNew } from '.'
import { useSell } from '..'

export type SellTabs = 'ONGOING' | 'STARTNEW'
export function Sell() {
    const theme = useTheme()
    const [searchParam, setSearchParam] = useSearchParams()

    const handleChange = (event: React.SyntheticEvent, newValue: SellTabs) => {
        const newParams = new URLSearchParams(searchParam)
        newParams.set('tab', newValue)
        setSearchParam(newParams, { replace: true })
    }
    const { formattedLeads, form, leadData, getLeadData } = useSell()
    const value = searchParam.get('tab') || 'ONGOING'

    if (
        getLeadData.some((result: { isLoading: boolean }) => result.isLoading)
    ) {
        return <LoadingAnimation />
    }

    return (
        <Container sx={{ px: 0 }}>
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
                        label="Ongoing Leads"
                        value="ONGOING"
                        sx={{ maxWidth: 'none' }}
                    />
                    <Tab
                        label="Start New"
                        value="STARTNEW"
                        sx={{ maxWidth: 'none' }}
                    />
                </TabList>
                <FormProvider {...form}>
                    <TabPanel sx={{ p: 0 }} value="ONGOING">
                        <OngoingLeads formattedLeads={formattedLeads} />
                    </TabPanel>
                </FormProvider>
                <TabPanel sx={{ p: 0 }} value="STARTNEW">
                    <StartNew newStartLeads={leadData?.STARTNEW ?? []} />
                </TabPanel>
            </TabContext>
        </Container>
    )
}
