import { NavigateNextOutlined } from '@mui/icons-material'
import { Divider, Stack, Typography, alpha, useTheme } from '@mui/material'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { IFormattedFamilyDetails } from '../hooks'

export const ClientFamilyDetails = ({
    familyDetails,
}: {
    familyDetails: IFormattedFamilyDetails[]
}) => {
    const theme = useTheme()

    return (
        <Stack direction="column" gap={2}>
            <Typography variant="body2">
                Following members are added from the mutual fund purchase
                history.
            </Typography>
            <Stack direction="column" gap={2}>
                {familyDetails.map(({ label, value }) => (
                    <Stack key={label} direction="column" gap={1}>
                        {value?.length > 0 && (
                            <Typography variant="h5">{label}</Typography>
                        )}
                        <Stack
                            direction="column"
                            bgcolor="background.paper"
                            borderRadius={4}
                        >
                            {value?.map((item, index) => (
                                <Fragment key={item.customerId}>
                                    {index !== 0 && (
                                        <Divider
                                            sx={{
                                                ml: 2,
                                                mr: 2,
                                                border: '1px solid',
                                                color: alpha(
                                                    theme.palette.common.white,
                                                    0.2
                                                ),
                                            }}
                                        />
                                    )}
                                    <Link
                                        style={{
                                            width: '100%',
                                            textDecoration: 'none',
                                            color: 'inherit',
                                        }}
                                        to={`/${item.customerId}/profile`}
                                    >
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            p={2}
                                            alignItems="center"
                                        >
                                            <Stack direction="column" gap={1}>
                                                <Typography
                                                    textTransform="capitalize"
                                                    variant="h6"
                                                >
                                                    {item.name}
                                                </Typography>
                                                {label === 'Minors' && (
                                                    <Typography
                                                        textTransform="capitalize"
                                                        color={alpha(
                                                            theme.palette.common
                                                                .white,
                                                            0.5
                                                        )}
                                                        variant="body2"
                                                    >
                                                        {item.relation}
                                                    </Typography>
                                                )}
                                            </Stack>
                                            <NavigateNextOutlined
                                                fontSize="large"
                                                sx={{ color: 'info.light' }}
                                            />
                                        </Stack>
                                    </Link>
                                </Fragment>
                            ))}
                        </Stack>
                    </Stack>
                ))}
            </Stack>
        </Stack>
    )
}
