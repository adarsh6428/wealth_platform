import {
    Timeline,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineItem,
    TimelineSeparator,
} from '@mui/lab'
import { Chip, Dialog, Typography, alpha, useTheme } from '@mui/material'
import { compareAsc, format, parseISO } from 'date-fns'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { dummyTimeLineData } from '.'

interface IRhythmChartProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
}
export const RhythmChart = ({ open, setOpen }: IRhythmChartProps) => {
    const onClose = () => setOpen(false)
    const { customerData } = useCustomerContext()
    const theme = useTheme()
    const sortedTimeLineData = dummyTimeLineData.sort((a, b) => {
        const dateA = parseISO(a.date)
        const dateB = parseISO(b.date)

        return compareAsc(dateB, dateA)
    })

    return (
        <Dialog open={open} fullScreen onClose={onClose}>
            <Header
                options={{
                    text: {
                        title: 'Rhythm Chart',
                        subtitle: customerData?.fullName ?? 'Hi User',
                    },
                    iconAction: {
                        primary: onClose,
                    },
                }}
            />
            <Timeline
                position="right"
                sx={{
                    margin: 0,
                }}
            >
                {sortedTimeLineData.map(
                    ({ date, isBold, isMilestone, label }) => (
                        <TimelineItem
                            key={label}
                            sx={{
                                '::before': {
                                    display: ' none',
                                },
                            }}
                        >
                            <TimelineSeparator
                                sx={{ p: 0, pl: isMilestone ? 0.6 : 0 }}
                            >
                                {!isMilestone && (
                                    <TimelineDot color="primary" />
                                )}
                                <TimelineConnector />
                            </TimelineSeparator>
                            <TimelineContent
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                }}
                            >
                                {isMilestone ? (
                                    <Chip
                                        sx={{
                                            backgroundColor: label.includes(
                                                'transaction'
                                            )
                                                ? 'success.light'
                                                : 'primary.dark',
                                        }}
                                        label={
                                            <Typography variant="body2">
                                                {label}
                                            </Typography>
                                        }
                                    />
                                ) : (
                                    <Typography
                                        textTransform="inherit"
                                        variant={isBold ? 'h6' : 'overline'}
                                        fontWeight={
                                            label === 'CLIENT ID CREATED'
                                                ? '800'
                                                : 'inherit'
                                        }
                                        lineHeight={1.2}
                                    >
                                        {label}
                                    </Typography>
                                )}
                                {!isMilestone && (
                                    <Typography
                                        color={alpha(
                                            theme.palette.common.white,
                                            0.5
                                        )}
                                        fontSize={11}
                                        variant="body1"
                                    >
                                        {format(new Date(date), 'dd/MM/yyyy')}
                                    </Typography>
                                )}
                            </TimelineContent>
                        </TimelineItem>
                    )
                )}
            </Timeline>
        </Dialog>
    )
}
