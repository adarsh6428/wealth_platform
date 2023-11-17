import { Cancel, Close } from '@mui/icons-material'
import { Chip, IconButton, Stack, Typography, styled } from '@mui/material'
import { useParams, useSearchParams } from 'react-router-dom'
import { goalSteps } from 'src/modules/goalsV2'
import { GoalsSchema } from 'src/modules/goalsV2/goals.constants'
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
    const { goalId } = useParams()
    const goalName = GoalsSchema[goalId as keyof typeof GoalsSchema]?.title

    const { confirmBeforeAction } = useGlobalContext()

    return (
        <AppliedFiltersStyled direction="column">
            <Stack direction="row" justifyContent="space-between">
                <Typography fontSize={18} fontWeight={800}>
                    {goalName}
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
                    <Cancel />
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
