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
import { HealthInsuranceSteps, useHealthContext } from 'src/providers/health'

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
    variant: string
}

interface HealthOffersListProps {
    filteredOfferList: IFilterOfferList[]
}

export const HealthOffersList: React.FC<HealthOffersListProps> = ({
    filteredOfferList,
}) => {
    const theme = useTheme()
    const { setActiveStep } = useHealthContext()

    const handleOfferSelected = () => {
        setActiveStep(HealthInsuranceSteps.planDetails)
    }

    return (
        <Box>
            {filteredOfferList.map((item) => (
                <Card
                    sx={{
                        borderRadius: 4,
                        padding: 1.5,
                        marginTop: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        background: theme.palette.primary.main,
                    }}
                    key={item.id}
                    onClick={() => handleOfferSelected()}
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
                            sx={{
                                width: 100,
                                height: 50,
                                background: theme.palette.common.black,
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
                                <Grid item xs={6} key={featureItems.id}>
                                    <Typography
                                        fontSize={14}
                                        sx={{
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
                            variant="contained"
                            color={
                                item.variant === 'green'
                                    ? 'success'
                                    : item.variant === 'blue'
                                      ? 'info'
                                      : 'inherit'
                            }
                            sx={{
                                borderRadius: 2,
                                fontSize: '11px',
                                fontWeight: '700',
                            }}
                        >
                            Sum Assured - {item.sumAssured}
                        </Button>
                        <Button
                            variant={
                                item.variant === 'green'
                                    ? 'contained'
                                    : 'outlined'
                            }
                            color={
                                item.variant === 'green'
                                    ? 'success'
                                    : item.variant === 'blue'
                                      ? 'info'
                                      : 'inherit'
                            }
                            sx={{
                                borderRadius: 2,
                                color: theme.palette.common.white,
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
        </Box>
    )
}

export default HealthOffersList
