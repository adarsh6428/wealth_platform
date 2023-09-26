import { FC, PropsWithChildren, useMemo } from 'react'
import { GoalsContext, IGoalsContext } from '.'

export const GoalsProvider: FC<PropsWithChildren> = ({ children }) => {
    const value: IGoalsContext = useMemo(() => ({}), [])

    return (
        <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>
    )
}
