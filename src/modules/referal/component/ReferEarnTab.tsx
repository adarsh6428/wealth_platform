import { MoreVert, NavigateNext } from '@mui/icons-material'
import { TabContext, TabList } from '@mui/lab'
import {
    Box,
    Card,
    Divider,
    Drawer,
    Stack,
    Tab,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { Nullable } from 'src/utilities'
import { ICommissionData, IUserReferralResponse, useRefer } from '../hooks'

interface SalesData {
    commissionAmount: string
    healthIsuranceSale: number | null
    lifeIsuranceSale: number | null
    motorIsuranceSale: number | null
    mutualFundsSale: number | null
    total: number
}

export const ReferEarnTab = ({
    referData,
}: {
    referData: Nullable<ICommissionData>
}) => {
    const theme = useTheme()
    const [searchParam, setSearchParam] = useSearchParams()
    const [selectedTab, setSelectedTab] = useState<
        'pending' | 'active' | 'rejected'
    >(
        (searchParam.get('tab') as 'pending' | 'active' | 'rejected') ||
            'pending'
    )
    const navigate = useNavigate()
    const [detailInfo, setDetailInfo] = useState(false)
    const { GetCommissionDetailsByAgentId } = useRefer()
    const [commissionDetails, setCommissionDetails] =
        useState<Nullable<SalesData>>()

    const userCounts = referData?.userReferralResponse.reduce(
        (acc, user) => {
            if (user.subStageCode === 'InActive') acc.pending += 1
            if (user.subStageCode === 'Active') acc.active += 1
            if (user.subStageCode === 'Rejected') acc.rejected += 1
            return acc
        },
        { pending: 0, active: 0, rejected: 0 }
    )

    const [activePersonDetails, setActivePersonDetails] =
        useState<Nullable<IUserReferralResponse>>(null)

    const activeDetails = (ele: IUserReferralResponse) => {
        setDetailInfo(true)
        setActivePersonDetails(ele)
        GetCommissionDetailsByAgentId?.mutate(ele?.userId, {
            onSuccess: (res) => {
                setCommissionDetails(res.data.response)
            },
        })
    }

    return (
        <>
            <TabContext value={selectedTab}>
                <TabList
                    onChange={(_, value) => {
                        setSelectedTab(value)
                        const newParams = new URLSearchParams(searchParam)
                        newParams.set('tab', value)
                        setSearchParam(newParams, { replace: true })
                    }}
                    textColor="secondary"
                    TabIndicatorProps={{
                        sx: {
                            display: 'none',
                        },
                    }}
                    sx={{
                        '.MuiTabs-flexContainer': {
                            pt: 2,
                            gap: 2,
                            pb: 0,
                        },
                        '.MuiTab-root': {
                            color: 'common.white',
                            textTransform: 'inherit',
                            flex: 0.35,
                            fontSize: 14,
                            fontWeight: 700,
                            borderRadius: 20,
                        },
                        width: '100%',
                        overflow: 'scroll',
                    }}
                >
                    <Tab
                        sx={{
                            backgroundColor:
                                selectedTab === 'pending'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label={`Pending(${userCounts?.pending})`}
                        value="pending"
                        aria-expanded="false"
                        aria-label="Toggle menu"
                    />
                    <Tab
                        sx={{
                            backgroundColor:
                                selectedTab === 'active'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label={`Active(${userCounts?.active})`}
                        value="active"
                        aria-expanded="false"
                        aria-label="Toggle menu"
                    />

                    <Tab
                        sx={{
                            backgroundColor:
                                selectedTab === 'rejected'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label={`Dropped(${userCounts?.rejected})`}
                        value="rejected"
                        aria-expanded="false"
                        aria-label="Toggle menu"
                    />
                </TabList>

                <Stack py={2} direction="column" gap={2}>
                    {referData?.userReferralResponse
                        .filter((e) => {
                            if (selectedTab === 'pending')
                                return e.subStageCode === 'InActive'
                            if (selectedTab === 'active')
                                return e.subStageCode === 'Active'
                            if (selectedTab === 'rejected')
                                return e.subStageCode === 'Rejected'
                            return false
                        })
                        .map((e) => (
                            <Card
                                key={e.userId}
                                sx={{ p: 2, borderRadius: '16px' }}
                            >
                                {selectedTab === 'pending' && (
                                    <>
                                        <Typography fontWeight={700} py={1}>
                                            {e.firstName} {e.lastName}
                                        </Typography>
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                        >
                                            <Box>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ opacity: '50%' }}
                                                >
                                                    {e.roleName}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ opacity: '50%' }}
                                                >
                                                    Invited on{' '}
                                                    {new Date(
                                                        e.createdon
                                                    ).toLocaleDateString(
                                                        'en-IN'
                                                    )}
                                                </Typography>
                                            </Box>
                                            <Stack
                                                flexDirection="row"
                                                gap={2}
                                                sx={{
                                                    color: theme.palette.info
                                                        .light,
                                                }}
                                            >
                                                <Typography fontWeight={700}>
                                                    Remind
                                                </Typography>
                                                <MoreVert fontWeight={700} />
                                            </Stack>
                                        </Stack>
                                    </>
                                )}

                                {selectedTab === 'active' && (
                                    <>
                                        <Box
                                            sx={{
                                                backgroundColor:
                                                    theme.palette.common
                                                        .darkGreen,
                                                width: 'fit-content',
                                                px: 2,
                                                py: 1,
                                                borderRadius: 100,
                                            }}
                                        >
                                            <Typography
                                                sx={{ fontWeight: 700 }}
                                            >
                                                ACTIVE
                                            </Typography>
                                        </Box>
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                            py={1}
                                        >
                                            <Typography fontWeight={700}>
                                                {e.firstName} {e.lastName}
                                            </Typography>
                                            <Stack flexDirection="row" gap={2}>
                                                <Typography fontWeight={700}>
                                                    + ₹
                                                    {e.agentCommissionAmount?.toLocaleString(
                                                        'en-IN'
                                                    )}
                                                </Typography>
                                                <NavigateNext
                                                    sx={{
                                                        color: theme.palette
                                                            .info.light,
                                                    }}
                                                    onClick={() =>
                                                        activeDetails(e)
                                                    }
                                                />
                                            </Stack>
                                        </Stack>
                                        <Box>
                                            <Typography
                                                variant="body2"
                                                sx={{ opacity: '50%' }}
                                            >
                                                {e.roleName}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{ opacity: '50%', py: 0.5 }}
                                            >
                                                Invited on{' '}
                                                {new Date(
                                                    e.createdon
                                                ).toLocaleDateString('en-IN')}
                                            </Typography>
                                        </Box>
                                    </>
                                )}

                                {selectedTab === 'rejected' && (
                                    <>
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                            py={1}
                                        >
                                            <Typography fontWeight={700}>
                                                {e.firstName} {e.lastName}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{ opacity: '50%', py: 0.5 }}
                                            >
                                                {new Date(
                                                    e.createdon
                                                ).toLocaleDateString('en-IN')}
                                            </Typography>
                                        </Stack>
                                        <Typography
                                            variant="body2"
                                            sx={{ opacity: '50%' }}
                                        >
                                            {e.roleName}
                                        </Typography>
                                        <Divider sx={{ my: 2 }} />
                                        <Typography
                                            sx={{
                                                textAlign: 'center',
                                                fontWeight: 700,
                                                color: theme.palette.info.light,
                                            }}
                                        >
                                            INVITE AGAIN
                                        </Typography>
                                    </>
                                )}
                            </Card>
                        ))}
                </Stack>
            </TabContext>
            <Drawer
                anchor="right"
                open={detailInfo}
                onClose={() => setDetailInfo(false)}
                PaperProps={{
                    sx: {
                        width: '100%',
                        maxWidth: '520px',
                        background: theme.palette.background.default,
                    },
                }}
            >
                <Box sx={{ position: 'relative', height: '100Vh' }}>
                    <Header
                        options={{
                            text: {
                                title: `${activePersonDetails?.firstName} ${activePersonDetails?.lastName}`,
                            },

                            iconAction: {
                                primary: () => setDetailInfo(false),
                            },
                        }}
                    />

                    <Box sx={{ p: 3 }}>
                        <Card
                            sx={{
                                py: 2.5,
                                px: 2,
                                borderRadius: 2,
                                // backgroundColor: theme.palette.common.darkBlue,
                            }}
                        >
                            <Typography variant="h5">
                                ₹{commissionDetails?.commissionAmount}
                            </Typography>
                            <Typography mt={1} sx={{ opacity: '50%' }}>
                                Your commission
                            </Typography>
                        </Card>
                        <Box>
                            <Typography variant="h5" sx={{ my: 2 }}>
                                {activePersonDetails?.firstName}’s Sales
                            </Typography>

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Health Insurance</Typography>
                                <Typography fontWeight={700}>
                                    ₹
                                    {commissionDetails?.healthIsuranceSale ?? 0}
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Life Insurance</Typography>
                                <Typography fontWeight={700}>
                                    ₹{commissionDetails?.lifeIsuranceSale ?? 0}
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Motor Insurance</Typography>
                                <Typography fontWeight={700}>
                                    ₹{commissionDetails?.motorIsuranceSale ?? 0}
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Mutual Funds</Typography>
                                <Typography fontWeight={700}>
                                    ₹{commissionDetails?.mutualFundsSale ?? 0}
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Total</Typography>
                                <Typography fontWeight={700}>
                                    ₹{commissionDetails?.total ?? 0}
                                </Typography>
                            </Stack>
                        </Box>
                    </Box>
                </Box>
            </Drawer>
        </>
    )
}
