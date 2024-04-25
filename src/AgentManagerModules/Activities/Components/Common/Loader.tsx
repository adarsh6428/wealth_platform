import { CircularProgress } from '@mui/material'

export const ActivityLoader = () => (
    <CircularProgress
        size={40}
        color="secondary"
        sx={{ alignSelf: 'center' }}
    />
)
