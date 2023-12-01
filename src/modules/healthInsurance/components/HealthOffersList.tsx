import MoreVertIcon from '@mui/icons-material/MoreVert'
import {
    Box,
    Button,
    Card,
    Grid,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { Fragment } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

interface Feature {
    id: number
    text: string
}

interface IFilterOfferList {
    id: number
    name: string
    feat: Feature[]
    sumAssured: string
    payInfo: string[]
}

interface HealthOffersListProps {
    filteredOfferList: IFilterOfferList[]
}

export const HealthOffersList: React.FC<HealthOffersListProps> = ({
    filteredOfferList,
}) => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()

    return (
        <>
            {filteredOfferList.map((item) => (
                <Card
                    sx={{
                        borderRadius: 4,
                        padding: 1.5,
                        marginTop: 2,
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                    key={item.id}
                    onClick={() =>
                        navigate(
                            `/${customerId}/health-insurance/health-plan-details`
                        )
                    }
                >
                    <Stack
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            flexDirection: 'row',
                            gap: 2,
                        }}
                    >
                        <Box
                            component="img"
                            src="https://picsum.photos/100/50"
                            sx={{
                                borderRadius: 2,
                            }}
                        />

                        <Typography
                            variant="body1"
                            fontSize={16}
                            lineHeight={1.5}
                            fontWeight={700}
                            flex={1}
                        >
                            {item.name}
                        </Typography>

                        <MoreVertIcon />
                    </Stack>

                    <Grid container spacing={1} sx={{ marginTop: 2 }}>
                        {item.feat.map(
                            (featureItems: { id: number; text: string }) => (
                                <Fragment key={featureItems.id}>
                                    <Grid xs={6} item>
                                        <Typography
                                            sx={{
                                                fontSize: '14px',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                display: '-webkit-box',
                                                WebkitLineClamp: '1',
                                                WebkitBoxOrient: 'vertical',
                                            }}
                                        >
                                            {featureItems.text}
                                        </Typography>
                                    </Grid>
                                </Fragment>
                            )
                        )}
                    </Grid>

                    <Stack
                        sx={{
                            display: 'flex',
                            gap: 1.5,
                            marginTop: 3,
                        }}
                    >
                        <Button
                            variant="outlined"
                            sx={{
                                borderRadius: 2,
                                fontSize: '11px',
                                fontWeight: '700',
                                color: theme.palette.common.white,
                            }}
                        >
                            Sum Assured - {item.sumAssured}
                        </Button>
                        <Button
                            sx={{
                                borderRadius: 2,
                                color: theme.palette.common.white,
                                background: '#1B4753',
                            }}
                        >
                            <Stack
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    flexDirection: 'coloum',
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                    }}
                                >
                                    ₹{item.payInfo[0]} / M
                                </Typography>
                                <Typography
                                    sx={{
                                        fontSize: 11,
                                    }}
                                >
                                    ₹{item.payInfo[1]} / Y
                                </Typography>
                            </Stack>
                        </Button>
                    </Stack>
                </Card>
            ))}
        </>
    )
}
