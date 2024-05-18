import { NavigateNext } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    IconButton,
    LinearProgress,
    MenuItem,
    Select,
    SelectChangeEvent,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useLoginStore } from 'src/providers'

export const AgentGoalList = () => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const [goalTimeFilter, setGoalTimeFilter] = useState('ongoing')

    const handleChangeGoalTime = (event: SelectChangeEvent) => {
        setGoalTimeFilter(event.target.value)
    }

    return (
        <AgentGoalListStyle>
            <Header
                options={{
                    text: {
                        title: 'Targets',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Container>
                <Select
                    fullWidth
                    placeholder="Filter Goals Details"
                    className="filter-goal"
                    value={goalTimeFilter}
                    onChange={handleChangeGoalTime}
                >
                    {[
                        {
                            label: 'Ongoing Targets',
                            value: 'ongoing',
                        },
                        {
                            label: 'Last Month (Aug 23)',
                            value: 'month',
                        },
                        {
                            label: 'Last 6 Months (Mar 23 - Aug 23) ',
                            value: '6months',
                        },
                        {
                            label: 'Last Year (Aug 22 - Aug 23)',
                            value: 'year',
                        },
                    ].map((item) => (
                        <MenuItem key={item.value} value={item.value}>
                            {item.label}
                        </MenuItem>
                    ))}
                </Select>
                <Link
                    to={`/${userLoggedInData?.userid}/agent-profile/goals/12`}
                >
                    <Card sx={{ mt: 3, p: 2 }}>
                        <Stack className="content-between">
                            <Typography variant="h6">
                                Cross-Selling Objective
                            </Typography>
                            <IconButton sx={{ p: 0 }}>
                                <NavigateNext />
                            </IconButton>
                        </Stack>

                        <LinearProgress
                            sx={{ mt: 2 }}
                            variant="determinate"
                            value={50}
                            color="info"
                        />

                        <Stack className="content-between" sx={{ mt: 1 }}>
                            <Typography variant="body2">
                                5/10 COMPLETED
                            </Typography>
                            <Typography variant="body2">
                                24 Jan 23 - 24 Jan 23
                            </Typography>
                        </Stack>

                        <Typography variant="body2" sx={{ mt: 2 }}>
                            Cross-sell at least 10 additional policies to
                            existing clients by the end of the year to increase
                            policy diversity.
                        </Typography>

                        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
                            APPLICABLE BONUS: ₹14,000
                        </Button>
                    </Card>
                </Link>
                <Link
                    to={`/${userLoggedInData?.userid}/agent-profile/goals/12`}
                >
                    <Card sx={{ mt: 3, p: 2 }}>
                        <Stack className="content-between">
                            <Typography variant="h6">
                                Training and Certification
                            </Typography>
                            <IconButton sx={{ p: 0 }}>
                                <NavigateNext />
                            </IconButton>
                        </Stack>

                        <LinearProgress
                            sx={{ mt: 2 }}
                            variant="determinate"
                            value={20}
                            color="info"
                        />

                        <Stack className="content-between" sx={{ mt: 1 }}>
                            <Typography variant="body2">
                                2/10 COMPLETED
                            </Typography>
                            <Typography variant="body2">
                                24 Jan 23 - 24 Jan 23
                            </Typography>
                        </Stack>

                        <Typography variant="body2" sx={{ mt: 2 }}>
                            Obtain an advanced insurance certification by
                            completing the required coursework and passing the
                            certification exam within six months.
                        </Typography>

                        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
                            APPLICABLE BONUS: ₹14,000
                        </Button>
                    </Card>
                </Link>
                <Link
                    to={`/${userLoggedInData?.userid}/agent-profile/goals/12`}
                >
                    <Card sx={{ mt: 3, p: 2 }}>
                        <Stack className="content-between">
                            <Typography variant="h6">
                                Average Premium Increase
                            </Typography>
                            <IconButton sx={{ p: 0 }}>
                                <NavigateNext />
                            </IconButton>
                        </Stack>

                        <LinearProgress
                            sx={{ mt: 2 }}
                            variant="determinate"
                            value={100}
                            color="success"
                        />

                        <Stack className="content-between" sx={{ mt: 1 }}>
                            <Typography variant="body2">
                                100% COMPLETED
                            </Typography>
                            <Typography variant="body2">
                                24 Jan 23 - 24 Jan 23
                            </Typography>
                        </Stack>

                        <Typography variant="body2" sx={{ mt: 2 }}>
                            Increase the average premium amount per policy by
                            10% within the next six months through effective
                            upselling and policy bundling.
                        </Typography>

                        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
                            ₹14,000 BONUS ON THE WAY!
                        </Button>
                    </Card>
                </Link>
            </Container>
        </AgentGoalListStyle>
    )
}

const AgentGoalListStyle = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    '.filter-goal': {
        background: theme.palette.primary.dark,
    },
}))
