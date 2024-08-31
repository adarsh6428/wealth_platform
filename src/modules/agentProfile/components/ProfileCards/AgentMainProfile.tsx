import { Box, Container, Grid, styled } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useAgentContext } from 'src/providers'
import {
    AgentInfoCard,
    AumGrowthCard,
    ClientsRatingForAgent,
    MetricesAdditionalInfo,
    PerformanceRankingCard,
    ProductivityRankInfo,
    ProspectData,
    ShareAgentProfileDialog,
} from '..'
import { useAgentProfile } from '../..'

export const AgentMainProfile = () => {
    const navigate = useNavigate()

    const { agentDetails } = useAgentContext()
    const [isProfileDetailsDialogOpen, setIsProfileDetailsDialogOpen] =
        useState<boolean>(false)
    const [contentShow, setContentShow] = useState<boolean>(false)
    const { agentReviewData } = useAgentProfile()

    const handleProfileDialogOpen = () => {
        setIsProfileDetailsDialogOpen(!isProfileDetailsDialogOpen)
    }

    const handleContentShow = () => {
        setContentShow(!contentShow)
    }
    return (
        <AgentProfileStyles>
            <Header
                options={{
                    text: {
                        title: 'My Profile',
                    },
                    iconAction: {
                        primary: () => navigate(`/`),
                    },
                }}
            />

            <Container>
                <Grid container direction="row" spacing={4}>
                    <Grid item xs={12}>
                        <AgentInfoCard agentDetails={agentDetails} />
                    </Grid>

                    {/*
                    // TODO: To be added when integrate the Agent Profile Public Info
                    <Grid item xs={12}>
                        <AgentPublicInfoCard />
                    </Grid>
                    */}

                    <Grid item xs={12}>
                        <PerformanceRankingCard />
                    </Grid>

                    {/*
                    // TODO: Sales to be integrated
                    <Grid item xs={12}>
                        <SalesCardInfo />
                    </Grid>
                    */}

                    {/*
                    // TODO: Months Earning to be integrated
                    <Grid item xs={12} md={6}>
                        <MonthsEarning />
                    </Grid>
                    */}

                    <Grid item xs={12}>
                        <AumGrowthCard />
                    </Grid>

                    {/*
                    // TODO: Badges to be integrated
                    <Grid item xs={12} md={6}>
                        <BadgesInfo />
                    </Grid>
                    */}

                    <Grid item xs={12} md={6}>
                        <ProductivityRankInfo />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <ProspectData />
                    </Grid>

                    {/*
                    // TODO: Targets info to be integrated
                    <Grid item xs={12} md={6}>
                        <AgentTargetsInfo />
                    </Grid>
                    */}

                    {/*
                    // TODO: Integrate client's rating for agent
                    */}
                    <Grid item xs={12} md={6}>
                        <ClientsRatingForAgent
                            agentReviewData={agentReviewData}
                        />
                    </Grid>

                    {/*
                    // TODO: Promotional Rewards to be integrated
                    <Grid item xs={12} md={6}>
                        <PromotionalRewards />
                    </Grid>
                    */}

                    {/*
                    // TODO: Integrate reports of sales earning
                    <Grid item xs={12} md={6}>
                        <ReportsOfAgentSalesEarning />
                    </Grid>
                    */}

                    {/*
                    // TODO: Integrate Agent Metrices
                    <Grid item xs={12}>
                        <PerformanceMetricesCard
                            handleContentShow={handleContentShow}
                        />
                    </Grid>
                    */}
                </Grid>
            </Container>

            <ShareAgentProfileDialog
                isProfileDetailsDialogOpen={isProfileDetailsDialogOpen}
                handleProfileDialogOpen={handleProfileDialogOpen}
            />

            <MetricesAdditionalInfo
                contentShow={contentShow}
                handleContentShow={handleContentShow}
            />
        </AgentProfileStyles>
    )
}

const AgentProfileStyles = styled(Box)(({ theme }) => ({
    '.overview-card-container': {
        marginTop: theme.spacing(2.5),
        '&.nomargin': {
            margin: 0,
        },
        '& .overview-card-title': {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: theme.spacing(0.5),
        },
    },
    '.blue-icon': {
        color: theme.palette.info.light,
    },
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // marginTop: theme.spacing(3),
        marginBottom: theme.spacing(0.5),
    },
    '.promotion-card': {
        padding: theme.spacing(2),
        '.small-progress-item': {
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing(1),
            lineHeight: 1,
        },
        '.small-progress-data': {
            fontSize: '20px',
            lineHeight: 1,
        },
        '.small-text': {
            marginTop: theme.spacing(1),
            fontSize: '11px',
            fontWeight: 700,
        },
        '.overview-chip': {
            background: '#185A27',
            fontSize: '11px',
            fontWeight: 700,
            marginBottom: theme.spacing(1.5),
        },
        '& .divider': {
            marginTop: theme.spacing(2),
            marginBottom: theme.spacing(2),
        },
    },

    '.leaderBoard-btn': {
        borderRadius: theme.spacing(6),
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        border: `1px solid ${theme.palette.common.brightYellow}`,
        background: '#352600',
        marginTop: theme.spacing(1),
        '& .btn-txt': {
            textAlign: 'center',
            color: theme.palette.common.brightYellow,
        },
    },
    '.blackBoard-btn': {
        borderRadius: theme.spacing(6),
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        background: theme.palette.primary.dark,
        textAlign: 'center',
        marginBottom: theme.spacing(2),
    },
    '.badges-img-group': {
        display: 'flex',
        justifyContent: 'flex-start',
        marginBottom: theme.spacing(1),
    },
    '.bg-green-btn': {
        padding: '5px 15px',
        borderRadius: '38px',
        background: '#185A27',
    },
    '.east-icon': {
        color: theme.palette.info.light,
    },
    '.light-card': {
        backgroundColor: theme.palette.primary.dark,
        borderRadius: '12px',
        padding: theme.spacing(2),
    },
}))
