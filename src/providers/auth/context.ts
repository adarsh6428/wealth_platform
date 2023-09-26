import { createContext, useContext } from 'react'

export interface IAuthContext {}
export const AuthContext = createContext<IAuthContext>({})
export const useAuthContext = () => useContext(AuthContext)
