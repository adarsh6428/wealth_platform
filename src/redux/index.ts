import {
    Action,
    AnyAction,
    ThunkAction,
    ThunkDispatch,
    configureStore,
} from '@reduxjs/toolkit'
import { useDispatch } from 'react-redux'
import { authSlice } from './auth'

const makeStore = () =>
    configureStore({
        reducer: {
            [authSlice.name]: authSlice.reducer,
        },
        devTools: true,
    })

export type AppStore = ReturnType<typeof makeStore>
export type AppState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

export type AppThunk<ReturnType = void> = ThunkAction<
    ReturnType,
    AppState,
    unknown,
    Action
>

export const useAuthDispatch = (): ThunkDispatch<AppState, void, AnyAction> =>
    useDispatch<AppDispatch>()

export const reduxStore = makeStore()
