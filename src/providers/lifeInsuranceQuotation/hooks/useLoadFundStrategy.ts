import { useMemo } from 'react'
import { FundStrategy } from 'src/utilities'

interface IUseLoadFundStrategy {
    fundStrategy: FundStrategy[]
}

export const useLoadFundStrategy = ({ fundStrategy }: IUseLoadFundStrategy) => {
    const fundStrategyOptions = useMemo(
        () =>
            fundStrategy.map(({ StrategyId, StrategyName }) => ({
                label: StrategyName,
                value: String(StrategyId),
            })),
        [fundStrategy]
    )
    return fundStrategyOptions
}
