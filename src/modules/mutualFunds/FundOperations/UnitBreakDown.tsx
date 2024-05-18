import { Card, Chip, Divider, Stack, Typography } from '@mui/material'
import { format } from 'date-fns'
import { useCountryContext, useHoldingsContext } from 'src/providers'

interface IUnitBreakdownData {
    unitsBreakdownData: {
        id: string
        label: string
        unitVal: number
        amount: number
    }[]
    highlightId?: string
}

export const UnitBreakDown = ({
    unitsBreakdownData,
    highlightId,
}: IUnitBreakdownData) => {
    const { formatCurrency } = useCountryContext()
    const { nav } = useHoldingsContext()
    return (
        <Stack>
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 1 }}
            >
                <Typography variant="h4">Units Breakdown</Typography>
                <Chip
                    color="success"
                    size="small"
                    sx={{
                        borderRadius: 2,
                        py: 1,
                        bgcolor: 'success.light',
                    }}
                    label={
                        <Typography variant="caption" fontWeight={700}>
                            ELSS 3Y
                        </Typography>
                    }
                />
            </Stack>
            <Stack direction="row">
                <Card
                    key="mf-detail"
                    sx={{
                        p: 2,
                        borderRadius: 2,
                        color: 'secondary.main',
                        width: '100%',
                    }}
                >
                    <Stack justifyContent="space-between" direction="column">
                        <Stack justifyContent="space-between" direction="row">
                            <Typography variant="body2">
                                Applicable NAV
                            </Typography>
                            <Typography variant="body2">
                                {nav} ({format(new Date(), 'dd MMM, yy')})
                            </Typography>
                        </Stack>
                        <Divider
                            sx={{
                                my: 1,
                            }}
                        />
                        <Stack gap={1}>
                            {unitsBreakdownData.map(
                                ({ amount, label, unitVal, id }) => (
                                    <Stack
                                        key={id}
                                        direction="row"
                                        justifyContent="space-between"
                                        sx={{
                                            '.unit-text': {
                                                fontWeight:
                                                    id === highlightId
                                                        ? 700
                                                        : 400,
                                            },
                                        }}
                                    >
                                        <Typography
                                            className="unit-text"
                                            variant="body2"
                                            width="40%"
                                        >
                                            {label}
                                        </Typography>
                                        <Typography
                                            className="unit-text"
                                            variant="body2"
                                            width="20%"
                                            textAlign="center"
                                        >
                                            {unitVal}
                                        </Typography>
                                        <Typography
                                            className="unit-text"
                                            variant="body2"
                                            width="40%"
                                            textAlign="end"
                                        >
                                            {formatCurrency(
                                                Math.trunc(
                                                    (amount ?? 0) * 100
                                                ) / 100,
                                                {
                                                    // roundingMode: 'trunc', // can it when all browsers support it
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                }
                                            )}
                                        </Typography>
                                    </Stack>
                                )
                            )}
                        </Stack>
                    </Stack>
                </Card>
            </Stack>
        </Stack>
    )
}

// const unitsByDurationData: {
//     label: string
//     unitVal: string
//     amount: number
// }[] = []

// {
//     !!unitsByDurationData.length && (
//         <>
//             <Divider
//                 sx={{
//                     my: theme.spacing(1),
//                 }}
//             />
//             <Stack justifyContent="space-between">
//                 <Stack
//                     direction="row"
//                     justifyContent="space-between"
//                     alignItems="center"
//                 >
//                     <Typography variant="body2" fontWeight={700}>
//                         UNITS BY DURATION
//                     </Typography>

//                     <IconButton
//                         onClick={() => setIsDurationExpanded((p) => !p)}
//                     >
//                         <KeyboardArrowDownIcon
//                             sx={{
//                                 color: 'info.light',
//                                 transform: isDurationExpanded
//                                     ? 'scale(1,-1)'
//                                     : '',
//                             }}
//                         />
//                     </IconButton>
//                 </Stack>
//                 <Collapse in={isDurationExpanded}>
//                     <Stack gap={1}>
//                         {unitsByDurationData.map(
//                             ({ amount, label, unitVal }) => (
//                                 <Stack
//                                     key={label}
//                                     direction="row"
//                                     justifyContent="space-between"
//                                 >
//                                     <Typography variant="body2" width="40%">
//                                         {label}
//                                     </Typography>
//                                     <Typography
//                                         variant="body2"
//                                         width="20%"
//                                         textAlign="center"
//                                     >
//                                         {unitVal}
//                                     </Typography>
//                                     <Typography
//                                         variant="body2"
//                                         width="40%"
//                                         textAlign="end"
//                                     >
//                                         {formatCurrency(amount)}
//                                     </Typography>
//                                 </Stack>
//                             )
//                         )}
//                     </Stack>
//                 </Collapse>
//             </Stack>
//         </>
//     )
// }
