import { ArrowForward, Search } from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    Container,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Header, InputWrapper } from 'src/components'
import { useCountryContext } from 'src/providers'
import { IMfHoldings } from 'src/utilities'
import { useAgentMfAUMDashboard } from '../hooks'

export const AllClientHoldings = () => {
    const navigate = useNavigate()
    const { formatCurrency } = useCountryContext()
    const { customerId } = useParams()
    const [searchValue, setSearchValue] = useState<string>('')
    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }
    const { agentMFHoldings, aggregateDataByClientCode, getAgentMFHoldings } =
        useAgentMfAUMDashboard()

    const filterMFAgentData = agentMFHoldings.filter((holding) =>
        holding.fullname.toLowerCase().includes(searchValue.toLowerCase())
    )

    const aggregatedData = aggregateDataByClientCode(filterMFAgentData)

    type GroupedData = Record<string, IMfHoldings[]>

    // Group data by fullname
    const groupedData: GroupedData = aggregatedData.reduce((acc, item) => {
        if (!acc[item.fullname]) {
            acc[item.fullname] = []
        }
        acc[item.fullname].push(item)
        return acc
    }, {})

    // Todo: need customerId in AgentHoldings ask to backend developer
    // const uniqueByClientCode = Array.from(
    //     new Map(agentMFHoldings.map((item) => [item.clientCode, item])).values()
    // )

    // Generate cards
    const cards = Object.entries(groupedData)
        .map(([fullname, entries]) => {
            const hasSelf = entries.some(
                (entry) => entry.investingFor === 'SELF'
            )
            const hasJoint = entries.some(
                (entry) => entry.investingFor === 'JOINT'
            )

            return entries.map((entry) => {
                let tag = ''
                if (hasSelf && hasJoint) {
                    tag =
                        entry.investingFor === 'SELF'
                            ? 'Self Holding'
                            : `Joint: ${[fullname.split(' ')[0], entry.jointLife1CustomerName?.split(' ')[0], entry.jointLife2CustomerName?.split(' ')[0]].filter(Boolean).join(', ')}`
                } else {
                    tag = ''
                }

                return {
                    id: entry.clientCode,
                    fullname: entry.fullname,
                    currentvalue: entry.currentvalue,
                    transactionCount: entry.transactionCount,
                    tag,
                }
            })
        })
        .flat()

    return (
        <>
            <Header
                options={{
                    text: {
                        title: `All Clients (${aggregatedData.length})`,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Container>
                <Stack my={1}>
                    <InputWrapper label="Search">
                        <OutlinedInput
                            type="text"
                            sx={{
                                backgroundColor: 'background.paper',
                                borderRadius: 1.5,
                            }}
                            onChange={handleSearchInput}
                            endAdornment={<Search color="secondary" />}
                            placeholder="Search by Customer Name"
                        />
                    </InputWrapper>
                    <Stack spacing={2} my={2}>
                        {getAgentMFHoldings?.isLoading ? (
                            <CircularProgress sx={{ alignSelf: 'center' }} />
                        ) : (
                            cards.map((card) => (
                                <Stack
                                    key={card.id}
                                    sx={{
                                        p: 2,
                                        backgroundColor: 'background.paper',
                                        borderRadius: 3,
                                    }}
                                    gap={1}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography variant="h6">
                                            {card.fullname}
                                        </Typography>
                                        <IconButton
                                            sx={{ padding: '0' }}
                                            // onClick={() =>
                                            //     navigate(
                                            //         `/mutual-funds/holdings/${customerId}`
                                            //     )
                                            // }
                                        >
                                            <ArrowForward color="info" />
                                        </IconButton>
                                    </Stack>
                                    {card.tag !== '' && (
                                        <Stack direction="row" gap={1}>
                                            <Box
                                                justifyContent="center"
                                                component="img"
                                                alt="asterisk"
                                                src="/assets/icons/asterisk_green.svg"
                                            />
                                            <Typography variant="caption">
                                                {card.tag}
                                            </Typography>
                                        </Stack>
                                    )}
                                    <Typography variant="body1">
                                        {formatCurrency(card.currentvalue)}
                                    </Typography>
                                    <Typography variant="body1">
                                        {card.transactionCount} Holdings
                                    </Typography>
                                </Stack>
                            ))
                        )}
                    </Stack>
                </Stack>
            </Container>
        </>
    )
}
