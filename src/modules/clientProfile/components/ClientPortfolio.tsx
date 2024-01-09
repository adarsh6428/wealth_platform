import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Button,
    Dialog,
    Divider,
    Stack,
    Tab,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { DarkPaper, Header } from 'src/components'
import { useCountryContext, useCustomerContext } from 'src/providers'
import { portfolioDummyData } from '.'

interface IClientPortfolioProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    openingFor: 'Policies' | 'Investments' | 'Fixed Deposits'
}

interface ICardDetails {
    name: string
    policyNumber: string
    startDate: string
    endDate: string
    premiumPayingYears: string
    sumAssured: string
    type: string
    status: string
    coverUpto: string
    coverage: string
}

const PolicyCard = ({
    policy,
    selectedTab,
}: {
    policy: ICardDetails
    selectedTab: 'open' | 'close'
}) => (
    <Stack
        bgcolor="background.paper"
        p={2}
        direction="column"
        gap={1.5}
        borderRadius={4}
        mt={2}
    >
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
        >
            <Box
                height={50}
                minWidth={70}
                borderRadius={2}
                bgcolor="background.default"
            />
            <Stack direction="column" gap={1}>
                <Typography
                    color={
                        selectedTab === 'close' ? 'error.main' : 'common.white'
                    }
                    variant="h1"
                    fontSize={11}
                >
                    {policy.startDate}
                </Typography>
                <Typography variant="body2" fontSize={11}>
                    Life Insurance Policy
                </Typography>
            </Stack>
        </Stack>
        <Stack direction="column">
            <Typography variant="h6">{policy.name}</Typography>
        </Stack>

        <Divider />
        <Stack direction="column">
            <Typography fontSize={11} variant="body2">
                Addons
            </Typography>
            <Typography variant="overline" textTransform="inherit">
                Critical Illness
            </Typography>
            <Typography variant="overline" textTransform="inherit">
                Accidental Disability
            </Typography>
        </Stack>
        {selectedTab === 'open' && (
            <Button variant="contained" fullWidth>
                File Claim
            </Button>
        )}
        <Button variant="outlined" fullWidth>
            View Details
        </Button>
    </Stack>
)

const FdCard = ({ fd }: { fd: ICardDetails }) => {
    const { symbol } = useCountryContext()
    return (
        <Stack
            bgcolor="background.paper"
            p={2}
            direction="column"
            gap={2}
            borderRadius={4}
            mt={2}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Box
                    height={50}
                    minWidth={70}
                    borderRadius={2}
                    bgcolor="background.default"
                />
                <Stack direction="column" gap={1}>
                    <Typography variant="body2" fontSize={11}>
                        Matures on
                    </Typography>
                    <Typography variant="h1" fontSize={11}>
                        {fd.startDate}
                    </Typography>
                </Stack>
            </Stack>
            <Stack direction="column">
                <Typography variant="h6">{fd.name}</Typography>
            </Stack>
            <Stack direction="row" gap={2}>
                <Stack flex={1} direction="column">
                    <Typography variant="body2" fontSize={11}>
                        Amount
                    </Typography>
                    <Typography variant="overline">
                        {symbol} {fd.coverage}
                    </Typography>
                </Stack>
                <Stack flex={1} direction="column">
                    <Typography variant="body2" fontSize={11}>
                        Tenure
                    </Typography>
                    <Typography variant="overline">{fd.coverUpto}</Typography>
                </Stack>
                <Stack flex={1} direction="column">
                    <Typography variant="body2" fontSize={11}>
                        Interest Rate
                    </Typography>
                    <Typography variant="overline">
                        {fd.premiumPayingYears} %
                    </Typography>
                </Stack>
            </Stack>

            <Button variant="outlined" fullWidth>
                View Details
            </Button>
        </Stack>
    )
}
const PolicyTabs = () => {
    const [tabValue, setTabValue] = useState('open')
    const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
        setTabValue(newValue)
    }
    return (
        <TabContext value={tabValue}>
            <Box>
                <TabList
                    onChange={handleTabChange}
                    textColor="secondary"
                    TabIndicatorProps={{
                        sx: {
                            display: 'none',
                        },
                    }}
                    sx={{
                        '.MuiTabs-flexContainer': {
                            p: 2,
                            gap: 2,
                        },
                    }}
                >
                    <Tab
                        sx={{
                            color: 'common.white',
                            textTransform: 'uppercase',
                            flex: 0.4,
                            fontSize: 14,
                            fontWeight: 700,
                            borderRadius: 10,
                            backgroundColor:
                                tabValue === 'open'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label={`Active (${portfolioDummyData.policies.sold.length})`}
                        value="open"
                    />
                    <Tab
                        sx={{
                            color: 'common.white',
                            textTransform: 'uppercase',
                            flex: 0.4,
                            fontSize: 14,
                            fontWeight: 700,
                            borderRadius: 10,
                            backgroundColor:
                                tabValue === 'close'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label={`Archived (${portfolioDummyData.policies.ongoing.length})`}
                        value="close"
                    />
                </TabList>
            </Box>
            <Stack>
                <TabPanel value="open">
                    {portfolioDummyData.policies.sold.map((policy) => (
                        <PolicyCard
                            selectedTab="open"
                            policy={policy}
                            key={policy.name}
                        />
                    ))}
                </TabPanel>
                <TabPanel value="close">
                    {portfolioDummyData.policies.ongoing.map((policy) => (
                        <PolicyCard
                            selectedTab="close"
                            policy={policy}
                            key={policy.name}
                        />
                    ))}
                </TabPanel>
            </Stack>
        </TabContext>
    )
}

const FixedDeposits = () => (
    <Stack p={2}>
        {portfolioDummyData.fixedDeposits.open.map((fd) => (
            <FdCard fd={fd} key={fd.name} />
        ))}
    </Stack>
)

const Investments = () => (
    <Stack>
        {portfolioDummyData.investments.pending.map((fd) => (
            <FdCard fd={fd} key={fd.name} />
        ))}
    </Stack>
)

export const ClientPortfolio = ({
    open,
    openingFor,
    setOpen,
}: IClientPortfolioProps) => {
    const handleBack = () => setOpen(false)
    const { customerData } = useCustomerContext()

    return (
        <Dialog
            open={open}
            onClose={handleBack}
            fullScreen
            PaperComponent={DarkPaper}
        >
            <Header
                options={{
                    text: {
                        title: customerData?.fullName ?? 'user name',
                        subtitle: openingFor,
                    },
                    iconAction: {
                        primary: () => handleBack(),
                    },
                }}
            />
            {openingFor === 'Policies' ? (
                <PolicyTabs />
            ) : (
                <Box>
                    {openingFor === 'Investments' ? (
                        <Investments />
                    ) : (
                        <FixedDeposits />
                    )}
                </Box>
            )}
        </Dialog>
    )
}
