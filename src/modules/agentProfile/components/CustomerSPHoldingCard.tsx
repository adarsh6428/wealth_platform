import { ArrowDownward, ArrowForward } from '@mui/icons-material'
import {
    Box,
    Divider,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCountryContext } from 'src/providers'
import { InvestmentDetail } from 'src/utilities'

interface CustomerCardProps {
    data: InvestmentDetail
    customerId: string
    type: string
    showTag: boolean
}

export const CustomerSPHoldingCard: React.FC<CustomerCardProps> = ({
    data,
    customerId,
    type,
    showTag,
}) => {
    const {
        parent,
        self,
        minor,
        jointLifeHolder1,
        jointLifeHolder2,
        systematicInvestmentResponse,
    } = data
    const { formatCurrency } = useCountryContext()
    const theme = useTheme()
    const navigate = useNavigate()

    let label = ''
    const names: string[] = []

    if (self) {
        names.push(self.customerName.split(' ')[0])
        label = 'Self'
    }

    if (minor && parent) {
        names.push(parent.customerName.split(' ')[0])
        names.push(minor.customerName.split(' ')[0])
        label = 'minor'
    }
    if ((jointLifeHolder1 || jointLifeHolder2) && parent) {
        if (label) label = 'Joint'
        names.push(parent.customerName.split(' ')[0])
        if (jointLifeHolder1)
            names.push(jointLifeHolder1.customerName.split(' ')[0])
        if (jointLifeHolder2)
            names.push(jointLifeHolder2.customerName.split(' ')[0])
    }

    return (
        <Stack
            bgcolor="background.paper"
            borderRadius={4}
            direction="column"
            gap={2}
            p={2}
            mb={1}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={0.5}
            >
                <Stack gap={1}>
                    <Typography variant="h5">
                        {/* {customerId} -{' '} */}
                        {parent?.customerName} ({data.totalcount})
                    </Typography>

                    {showTag && (
                        <Stack direction="row" gap={1}>
                            <Box
                                justifyContent="center"
                                component="img"
                                alt="asterisk"
                                src="/assets/icons/asterisk_green.svg"
                            />
                            <Typography variant="body2" fontSize={11}>
                                {label === 'Self'
                                    ? 'Self Holding'
                                    : `${label} : ${names.join(', ')})`}
                            </Typography>
                        </Stack>
                    )}
                </Stack>
                <IconButton
                    sx={{ padding: '0' }}
                    onClick={() =>
                        navigate(`/mutual-funds/holdings/${customerId}`)
                    }
                >
                    <ArrowForward color="info" />
                </IconButton>
            </Stack>

            {systematicInvestmentResponse.map((t, index) => (
                <Stack key={t.amount + t.mstarid} gap={1}>
                    <Stack spacing={1}>
                        <Typography
                            lineHeight={1.5}
                            textTransform="inherit"
                            variant="overline"
                            fontWeight={type === 'STP' ? 'normal' : 'bold'}
                        >
                            {t.fromschemename === ''
                                ? 'NOT available'
                                : t.fromschemename}
                        </Typography>
                        {type === 'STP' && (
                            <>
                                <ArrowDownward />
                                <Typography
                                    lineHeight={1.5}
                                    textTransform="inherit"
                                    variant="overline"
                                >
                                    {t.toschemename}
                                </Typography>
                            </>
                        )}
                    </Stack>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        mb={1}
                    >
                        <Stack
                            sx={{
                                paddingLeft: 1.5,
                                borderLeft: `4px solid ${theme.palette.info.dark}`,
                            }}
                            gap={0.5}
                        >
                            <Typography
                                variant="body2"
                                sx={{ fontWeight: '700' }}
                            >
                                {format(
                                    new Date(t.ceasedate ?? new Date()),
                                    'dd-MMM'
                                )}
                            </Typography>
                            <Typography variant="body2" fontSize={11}>
                                Due in 12 days
                            </Typography>
                        </Stack>
                        <Stack gap={0.5}>
                            <Typography
                                variant="body2"
                                sx={{ fontWeight: '700' }}
                            >
                                {formatCurrency(t.amount)}
                            </Typography>
                            <Typography variant="body2" fontSize={11}>
                                every month
                            </Typography>
                        </Stack>
                    </Stack>
                    {index < systematicInvestmentResponse.length - 1 && (
                        <Divider />
                    )}
                </Stack>
            ))}
        </Stack>
    )
}
