import { Cancel } from '@mui/icons-material'
import { Chip, IconButton, Stack, Typography, styled } from '@mui/material'
import { useParams, useSearchParams } from 'react-router-dom'
import { GoalsSchema } from 'src/modules/goalsV2/goals.constants'
import { useGlobalContext, useMutualFundsContext } from 'src/providers'

export const AppliedFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const { filterOptions, setFilterOptions } = useMutualFundsContext()
    const counts = Object.entries(filterOptions).map(([key, value]) => ({
        name: key === 'subCategory' ? 'Sub Category' : key,
        count: value?.length as number,
    }))
    const { goalId } = useParams()
    const goalName =
        GoalsSchema[goalId as keyof typeof GoalsSchema]?.title ?? goalId

    const { confirmBeforeAction } = useGlobalContext()

    const removeFiltersOnly = () => {
        setSearchParams(
            { sortBy: searchParams.get('sortBy') ?? 'returns' },
            {
                replace: true,
            }
        )
    }

    return (
        <AppliedFiltersStyled direction="column">
            <Stack direction="row" justifyContent="space-between">
                <Typography fontSize={18} fontWeight={800}>
                    {goalName}
                </Typography>
                <IconButton
                    onClick={() => {
                        if (searchParams.get('recommended') === 'true') {
                            confirmBeforeAction(
                                () => {
                                    // setSearchParams(undefined, {
                                    //     replace: true,
                                    // })
                                    removeFiltersOnly()

                                    setFilterOptions({
                                        Category: [],
                                        subCategory: [],
                                        risk: [],
                                        rating: [],
                                        AMC: [],
                                    })
                                },
                                {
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
                                }
                            )
                        } else {
                            removeFiltersOnly()
                            setFilterOptions({
                                Category: [],
                                subCategory: [],
                                risk: [],
                                rating: [],
                                AMC: [],
                            })
                        }
                    }}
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
                                    textTransform="capitalize"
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
