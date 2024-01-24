import { Search } from '@mui/icons-material'
import { Chip, Stack, Typography, alpha, useTheme } from '@mui/material'
import { format } from 'date-fns'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { TextInput } from 'src/components'
import { ILead } from '..'

interface IOngoingLeadsProps {
    formattedLeads: {
        label: string
        lead: ILead[]
    }[]
}
export function OngoingLeads({ formattedLeads }: IOngoingLeadsProps) {
    const theme = useTheme()
    const navigate = useNavigate()

    return (
        <Stack direction="column" gap={2} p={2}>
            <TextInput
                label="Search"
                variant="light"
                name="searchOngoingValue"
                sx={{
                    borderRadius: 4,
                    backgroundColor: theme.palette.background.paper,
                }}
                endAdornment={<Search />}
                placeholder="Search"
            />
            <Stack direction="column" gap={1}>
                {formattedLeads?.map((item, index) => (
                    <Stack
                        alignItems="start"
                        direction="column"
                        gap={2}
                        key={item?.label}
                    >
                        <Chip
                            label={
                                <Typography variant="overline">
                                    {index + 1}. {item.label} (
                                    {item?.lead?.length})
                                </Typography>
                            }
                            sx={{
                                backgroundColor: 'success.light',
                                p: 1.5,
                            }}
                        />
                        <Stack
                            direction="column"
                            width="100%"
                            borderLeft="2px dashed"
                            borderColor={alpha(
                                theme.palette.common.lightgrey ??
                                    'common.white',
                                0.5
                            )}
                            pl={2}
                        >
                            {item?.lead?.map(
                                ({
                                    category,
                                    createdOn,
                                    fullName,
                                    planName,
                                    customerId,
                                }) => (
                                    <Stack
                                        key={
                                            (category ?? '') +
                                            (createdOn ?? '') +
                                            fullName +
                                            planName +
                                            customerId
                                        }
                                        p={2}
                                        borderRadius={5}
                                        direction="column"
                                        gap={1.5}
                                        bgcolor="background.paper"
                                        width="100%"
                                        mb={2}
                                        onClick={() =>
                                            navigate(
                                                `/${customerId}/profile/?type=ongoingLead`
                                            )
                                        }
                                    >
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Chip
                                                label={category}
                                                sx={{
                                                    backgroundColor:
                                                        'primary.dark',
                                                    fontSize: 12,
                                                    fontWeight: 700,
                                                }}
                                            />
                                            <Typography
                                                variant="body2"
                                                fontSize={11}
                                            >
                                                {format(
                                                    new Date(
                                                        createdOn ?? new Date()
                                                    ),
                                                    'dd MMM yyyy'
                                                )}
                                            </Typography>
                                        </Stack>
                                        <Typography variant="h6">
                                            {fullName}
                                        </Typography>
                                        <Typography variant="body1">
                                            {planName}
                                        </Typography>
                                    </Stack>
                                )
                            )}
                        </Stack>
                    </Stack>
                ))}
            </Stack>
        </Stack>
    )
}
