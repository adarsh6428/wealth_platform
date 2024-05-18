import { Search } from '@mui/icons-material'
import { Button, Stack, TextField, Typography, useTheme } from '@mui/material'
import { ButtonContainer } from 'src/components'
import { IFundDetails, Nullable } from 'src/utilities'
import { FundCard } from '../FundCard'

interface ISelectNewFundProps {
    title: 'Switch' | 'Transfer'
    funds: IFundDetails[]
    loadMore: () => void
    hasMore: boolean
    currentFund?: Pick<
        IFundDetails,
        | 'mStarID'
        | 'fundName'
        | 'netExpenseRatio'
        | 'dividendReinvestmentFlag'
        | 'ratingOverall'
        | 'return1Yr'
    >
    onCardClick: (mstarId: string) => void
    onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    search: string
    selectedFund: Nullable<string>
    handleNext: () => void
}

export const SelectNewFund = ({
    title,
    funds,
    hasMore,
    loadMore,
    currentFund,
    onCardClick,
    onSearchChange,
    search,
    selectedFund,
    handleNext,
}: ISelectNewFundProps) => {
    const theme = useTheme()
    return (
        <Stack flex={1}>
            <Stack p={2} gap={1.5}>
                {currentFund && (
                    <FundCard options={{ hideLogo: true }} fund={currentFund} />
                )}
                <Typography variant="h4">{title} To</Typography>
                <Stack gap={1.5}>
                    <Stack gap={0.5}>
                        <Typography variant="h6">Search</Typography>
                        <TextField
                            fullWidth
                            placeholder="Search Mutual Funds"
                            value={search}
                            onChange={onSearchChange}
                            sx={{
                                '.MuiOutlinedInput-notchedOutline': {
                                    border: `1px solid ${theme.palette.grey[500]}`,
                                },
                            }}
                            InputProps={{
                                endAdornment: (
                                    <Search sx={{ color: 'info.light' }} />
                                ),
                                sx: {
                                    backgroundColor: theme.palette.common.black,
                                    borderRadius: 3,
                                },
                            }}
                        />
                    </Stack>
                    <Stack gap={1.5}>
                        {funds.map((fund) => (
                            <FundCard
                                options={{ hideLogo: true }}
                                key={fund.mStarID}
                                fund={fund}
                                cardProps={{
                                    onClick: () => onCardClick(fund.mStarID),
                                    sx: {
                                        border:
                                            selectedFund === fund.mStarID
                                                ? `2px solid ${theme.palette.info.light}`
                                                : `2px solid ${theme.palette.background.paper}`,
                                    },
                                }}
                            />
                        ))}
                    </Stack>
                    {hasMore && <Button onClick={loadMore}>Show More</Button>}
                    {/* {funds?.length === 0 && (
                    <Typography my={2} variant="h4">
                        Not Found!
                    </Typography>
                )} */}
                </Stack>
            </Stack>
            <ButtonContainer>
                <Button
                    onClick={handleNext}
                    disabled={!selectedFund}
                    fullWidth
                    variant="outlined"
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
