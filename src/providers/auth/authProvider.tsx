import { FC, PropsWithChildren, useMemo } from 'react'
import { AuthContext, IAuthContext } from '.'

export const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
    const value: IAuthContext = useMemo(() => ({}), [])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
