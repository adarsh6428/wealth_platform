import { createSlice } from '@reduxjs/toolkit'

export interface AuthState {
    authState: boolean
}
const initialState: AuthState = {
    authState: false,
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAuthState(state, action) {
            state.authState = action.payload
        },
    },
    extraReducers: () => {},
})
