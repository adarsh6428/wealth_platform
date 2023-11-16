import { Close } from '@mui/icons-material'
import { Chip, IconButton, Stack, Typography, styled } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { useGlobalContext } from 'src/providers'
import { IFilterOptions } from 'src/utilities'

export const AppliedFilters = ({
    filterOptions,
}: {
    filterOptions: IFilterOptions
}) => {
    const [searchParam, setSearchParam] = useSearchParams()

    const counts = Object.entries(filterOptions).map(([key, value]) => ({
        name: key,
        count: value.length as number,
    }))

    const { confirmBeforeAction } = useGlobalContext()

    return (
        <AppliedFiltersStyled direction="column">
            <Stack direction="row" justifyContent="space-between">
                <Typography fontSize={18} fontWeight={800}>
                    Goal Name
                </Typography>
                <IconButton
                    onClick={() =>
                        confirmBeforeAction(() => setSearchParam(''), {
                            title: 'Discard Suggested Mutual Funds?',
                            description:
                                'Wealth-Right recommends using the suggested mutual funds for advising your clients.',
                            confirmText: 'Discard Suggestions',
                            cancelText: 'Cancel',
                            buttonProps: {
                                confirmation: {
                                    variant: 'contained',
                                    color: 'error',
                                },
                                cancel: {
                                    variant: 'text',
                                },
                            },
                            typographyProps: {
                                title: {
                                    variant: 'h4',
                                },
                                description: {
                                    variant: 'body1',
                                },
                            },
                        })
                    }
                    sx={{ p: 0 }}
                >
                    <Close />
                </IconButton>
            </Stack>
            <Stack direction="row" className="chip-container">
                {counts.map(({ name, count }) => {
                    if (!count) return

                    return (
                        <Chip
                            key={name}
                            color="info"
                            label={
                                <Typography
                                    variant="overline"
                                    textTransform="inherit"
                                >
                                    {name}: {count}
                                </Typography>
                            }
                        />
                    )
                })}
            </Stack>
        </AppliedFiltersStyled>
    )
}

const AppliedFiltersStyled = styled(Stack)(({ theme }) => ({
    padding: theme.spacing(2),
    gap: theme.spacing(2),
    backgroundColor: theme.palette.background.paper,
    '.chip-container': {
        gap: theme.spacing(1),
        width: '100%',
        overflow: 'scroll',
        '::-webkit-scrollbar': {
            display: 'none',
        },
        '-ms-overflow-style': 'none',
        'scrollbar-width': 'none',
    },
}))
