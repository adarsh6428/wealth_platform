import { ExpandLess, Search } from '@mui/icons-material'
import {
    Chip,
    Collapse,
    Stack,
    Typography,
    alpha,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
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
    const [detailView, setDetailView] = useState({ isOpen: false, index: 0 })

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
                    <Stack direction="column" gap={2} key={item?.label}>
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                        >
                            <Chip
                                label={
                                    <Typography variant="overline">
                                        {index + 1}. {item.label} (
                                        {item?.lead?.length})
                                    </Typography>
                                }
                                onClick={() =>
                                    detailView.isOpen &&
                                    index === detailView.index
                                        ? setDetailView({
                                              isOpen: false,
                                              index,
                                          })
                                        : setDetailView({
                                              isOpen: true,
                                              index,
                                          })
                                }
                                sx={{
                                    backgroundColor: 'success.light',
                                    p: 1.5,
                                    '&:hover': {
                                        backgroundColor: 'success.light',
                                    },
                                }}
                            />
                            <ExpandLess
                                onClick={() =>
                                    detailView.isOpen &&
                                    index === detailView.index
                                        ? setDetailView({
                                              isOpen: false,
                                              index,
                                          })
                                        : setDetailView({
                                              isOpen: true,
                                              index,
                                          })
                                }
                                sx={{
                                    transform:
                                        detailView.isOpen &&
                                        detailView.index === index
                                            ? ''
                                            : 'rotate(180deg)',
                                    transition: '0.3s',
                                }}
                            />
                        </Stack>
                        <Collapse
                            in={detailView.isOpen && detailView.index === index}
                        >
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
                                                    `/${customerId}/profile/?type=lead`
                                                )
                                            }
                                        >
                                            <Stack
                                                direction="row-reverse"
                                                justifyContent="space-between"
                                                alignItems="center"
                                            >
                                                <Typography
                                                    variant="body2"
                                                    fontSize={11}
                                                >
                                                    {createdOn &&
                                                        format(
                                                            new Date(
                                                                createdOn.slice(
                                                                    0,
                                                                    -1
                                                                ) ?? new Date()
                                                            ),
                                                            'dd MMM yyyy'
                                                        )}
                                                </Typography>

                                                {/* {category && (
                                                    <Chip
                                                        label={category}
                                                        sx={{
                                                            backgroundColor:
                                                                'primary.dark',
                                                            fontSize: 12,
                                                            fontWeight: 700,
                                                        }}
                                                    />
                                                )} */}
                                                <Typography variant="h6">
                                                    {fullName}
                                                </Typography>
                                            </Stack>
                                            {/* <Typography variant="h6">
                                                {fullName}
                                            </Typography> */}
                                            {/* <Typography variant="body1">
                                                {planName}
                                            </Typography> */}
                                        </Stack>
                                    )
                                )}
                            </Stack>
                        </Collapse>
                    </Stack>
                ))}
            </Stack>
        </Stack>
    )
}
