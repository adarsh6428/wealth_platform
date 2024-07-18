import { East, InfoOutlined } from '@mui/icons-material'
import { Card, Grid, Stack, Typography, useTheme } from '@mui/material'
import { PerformanceProgress } from 'src/components'

export const PerformanceMetricesCard = ({
    handleContentShow,
}: {
    handleContentShow: () => void
}) => {
    const theme = useTheme()
    return (
        <Stack>
            <Stack className="content-between">
                <Typography variant="h5">Sales / Earnings Reports</Typography>
                <Typography variant="body2">
                    <East className="east-icon" />
                </Typography>
            </Stack>
            <Grid container spacing={1}>
                <Grid xs={6} item>
                    <Card sx={{ p: 2, borderRadius: 3 }}>
                        <Stack alignItems="center" gap={1}>
                            <PerformanceProgress
                                progressValue={34}
                                maxValue={100}
                                size={120}
                                isBlock
                                showMaxValue
                                background={theme.palette.common.white}
                            />
                            <Stack alignItems="center">
                                <Typography
                                    variant="body1"
                                    sx={{ fontWeight: 700 }}
                                >
                                    Renewals
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 0.3 }}>
                                    Could be better
                                </Typography>
                            </Stack>
                            <InfoOutlined
                                color="info"
                                onClick={handleContentShow}
                            />
                        </Stack>
                    </Card>
                </Grid>
                <Grid xs={6} item>
                    <Card sx={{ p: 2, borderRadius: 3 }}>
                        <Stack alignItems="center" gap={1}>
                            <PerformanceProgress
                                progressValue={83}
                                maxValue={100}
                                size={120}
                                isBlock
                                showMaxValue
                                background={theme.palette.common.white}
                            />
                            <Stack alignItems="center">
                                <Typography
                                    variant="body1"
                                    sx={{ fontWeight: 700 }}
                                >
                                    Redemptions
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 0.3 }}>
                                    Excellent
                                </Typography>
                            </Stack>
                            <InfoOutlined
                                color="info"
                                onClick={handleContentShow}
                            />
                        </Stack>
                    </Card>
                </Grid>
                <Grid xs={6} item>
                    <Card sx={{ p: 2, borderRadius: 3 }}>
                        <Stack alignItems="center" gap={1}>
                            <PerformanceProgress
                                progressValue={79}
                                maxValue={100}
                                size={120}
                                isBlock
                                showMaxValue
                                background={theme.palette.common.white}
                            />
                            <Stack alignItems="center">
                                <Typography
                                    variant="body1"
                                    sx={{ fontWeight: 700 }}
                                >
                                    Persistency
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 0.3 }}>
                                    Good
                                </Typography>
                            </Stack>
                            <InfoOutlined
                                color="info"
                                onClick={handleContentShow}
                            />
                        </Stack>
                    </Card>
                </Grid>
                <Grid xs={6} item>
                    <Card sx={{ p: 2, borderRadius: 3 }}>
                        <Stack alignItems="center" gap={1}>
                            <PerformanceProgress
                                progressValue={63}
                                maxValue={100}
                                size={120}
                                isBlock
                                showMaxValue
                                background={theme.palette.common.white}
                            />
                            <Stack alignItems="center">
                                <Typography
                                    variant="body1"
                                    sx={{ fontWeight: 700 }}
                                >
                                    Claims
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 0.3 }}>
                                    Good
                                </Typography>
                            </Stack>
                            <InfoOutlined
                                color="info"
                                onClick={handleContentShow}
                            />
                        </Stack>
                    </Card>
                </Grid>
            </Grid>
        </Stack>
    )
}
