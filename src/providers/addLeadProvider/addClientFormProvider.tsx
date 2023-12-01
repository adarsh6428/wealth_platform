import { FC, PropsWithChildren, useMemo } from 'react'
import { AddClientContext } from './context'

export const AddClientProvider: FC<PropsWithChildren> = ({ children }) => {
    const value = useMemo(() => ({}), [])
    return (
        <AddClientContext.Provider value={value}>
            {children}
        </AddClientContext.Provider>
    )
}
