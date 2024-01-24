import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    Divider,
    Stack,
    Typography,
} from '@mui/material'
import { Fragment } from 'react'
import { DoughnutProgress, Header } from 'src/components'
import { useCountryContext } from 'src/providers'

interface IKnowMoreDialogProps {
    open: boolean
    onClose: () => void
    id?: string
    title?: string
    subtitle?: string
    current?: number
    ideal?: number
    gap?: number
}

export const KnowMoreDialog = ({
    open,
    onClose,
    id,
    title,
    subtitle,
    current,
    ideal,
    gap,
}: IKnowMoreDialogProps) => {
    const value = !current ? 0 : Math.trunc((current / (ideal ?? 1)) * 100)
    const { formatCurrency } = useCountryContext()
    const data = {
        ideal: ideal ?? 0,
        current: current ?? 0,
        gap: gap ?? 0,
    }
    const getColor = () => {
        switch (true) {
            case value < 50:
                return 'error.main'
            case value < 75:
                return 'error.dark'
            case value <= 100:
                return '#10B981'
            default:
                return 'red'
        }
    }
    const color = getColor()
    return (
        <Dialog
            fullScreen
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    bgcolor: 'background.default',
                },
            }}
        >
            <Header
                disableBack
                options={{
                    text: {
                        title: 'Know More',
                    },
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: onClose,
                    },
                }}
            />
            <Stack p={2} mb={3} gap={3}>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Stack gap={0.5}>
                        <Typography variant="h4">{title}</Typography>
                        <Typography color="common.lightgrey" variant="caption">
                            {subtitle}
                        </Typography>
                    </Stack>
                    <DoughnutProgress variant="secondary" value={value} />
                </Stack>
                <Stack gap={1.5}>
                    {Object.entries(data).map(([key, val], index) => (
                        <Fragment key={key}>
                            {index !== 0 && <Divider />}
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Stack
                                    direction="row"
                                    gap={1}
                                    alignItems="center"
                                >
                                    {key !== 'ideal' && (
                                        <Box
                                            sx={{
                                                height: 10,
                                                width: 10,
                                                bgcolor:
                                                    key === 'current'
                                                        ? color
                                                        : 'primary.dark',
                                                borderRadius: '50%',
                                            }}
                                        />
                                    )}
                                    <Typography
                                        variant="body2"
                                        textTransform="capitalize"
                                    >
                                        {key}
                                    </Typography>
                                </Stack>
                                <Typography variant="body2" fontWeight="bold">
                                    {formatCurrency(val, {
                                        notation: 'compact',
                                    })}
                                </Typography>
                            </Stack>
                        </Fragment>
                    ))}
                </Stack>
                <Card
                    sx={{
                        borderRadius: 4,
                        pb: 1,
                        pt: 2,
                        px: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                    }}
                >
                    <Typography variant="h6" px={1}>
                        How is the &apos;Ideal&apos; backup savings value
                        calculated?
                    </Typography>
                    <Button variant="text">Know More</Button>
                </Card>
                <Stack gap={2}>
                    <Typography variant="h5">
                        What exactly is backup savings?
                    </Typography>
                    <Box
                        component="img"
                        src="/assets/images/backup-savings.png"
                    />
                    <Typography variant="body2">
                        A backup savings or emergency fund is like a money
                        safety net. It&apos;s a stash of cash set aside for
                        unexpected situations, like medical bills or car
                        repairs. Having it helps you handle surprises without
                        stressing about money and keeps your financial plans
                        secure.
                    </Typography>
                </Stack>
                <Stack gap={2}>
                    <Typography variant="h5">
                        What is at risk if you dont have an emergency fund?
                    </Typography>
                    <Stack gap={1}>
                        {[
                            'Financial Stability',
                            'Debt Accumulation',
                            'Missed Opportunities',
                            'Impact on Daily Living',
                            'Increased Stress',
                        ].map((label) => (
                            <Stack
                                alignItems="center"
                                key={label}
                                direction="row"
                                gap={1.5}
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/emergency.svg"
                                />
                                <Typography variant="body2">{label}</Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Stack>
            </Stack>
        </Dialog>
    )
}
