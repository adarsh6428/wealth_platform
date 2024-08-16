import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Button, Tab } from '@mui/material'
import { useState } from 'react'
import {
    createSearchParams,
    useLocation,
    useNavigate,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useGenerateProposalForm } from 'src/modules/lifeInsurance/hooks'
import { ISaveApplication } from 'src/utilities'
import { useMotorQuotationData } from '../hooks'
import { CashlessGarages } from './CashlessGarages'
import { PremiumBreakup } from './PremiumBreakup'

export const PlanDetails = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const [tabValue, setTabValue] = useState('PB')
    const handleTabChange = (event: React.SyntheticEvent, newValue: string) =>
        setTabValue(newValue)
    const [searchParams, setSearchParams] = useSearchParams()
    const quotationId = searchParams.get('quotationId')
    const { quotationPremiumData } = useMotorQuotationData(quotationId ?? '')
    const { offer } = location.state || {}
    const locationData = quotationPremiumData || offer
    const { customerId } = useParams()
    const { postSaveApplication } = useGenerateProposalForm()

    const handleRedirection = (arg: 'paynow' | 'paylater') => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                if (!proposalId) return
                if (arg === 'paynow') {
                    navigate(
                        `/${customerId}/motor-insurance/products/${locationData.productID}/pay-premium/${quotationId}/${proposalId}`
                    )
                }
                if (arg === 'paylater') {
                    navigate({
                        pathname: `/${customerId}/motor-insurance/proposal-form/${proposalId}`,
                        search: createSearchParams({
                            productId: (
                                locationData.productID ?? ''
                            ).toString(),
                            quotationId: (
                                locationData.quotationNo ?? ''
                            ).toString(),
                        })?.toString(),
                    })
                }
            },
        })
    }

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

            <ButtonContainer
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                }}
            >
                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        background: 'none',
                        border: '2px solid #0E86A6',
                        color: '#0E86A6',
                    }}
                    onClick={() => handleRedirection('paylater')}
                >
                    PAY LATER
                </Button>
                <Button
                    variant="contained"
                    onClick={() => handleRedirection('paynow')}
                    fullWidth
                >
                    PAY NOW
                </Button>
            </ButtonContainer>
        </>
    )
}
