import { CheckCircle, Close } from '@mui/icons-material'
import { Stack, Typography } from '@mui/material'
import { useSearchParams } from 'react-router-dom'

const FailureStatus = ['FAILURE', 'N']
const SuccessStatus = ['SUCCESS', 'Y']
export const AuthStatus = () => {
    const [searchParams] = useSearchParams()
    const status = searchParams.get('STATUS') ?? ''
    return (
        <Stack
            height="100dvh"
            justifyContent="center"
            alignItems="center"
            bgcolor="background.default"
        >
            <Stack justifyContent="center" alignItems="center" gap={2}>
                <Stack
                    justifyContent="center"
                    alignItems="center"
                    sx={{
                        backgroundColor: SuccessStatus.includes(status)
                            ? 'success.light'
                            : 'info.dark',

                        height: 100,
                        width: 100,
                        borderRadius: '50%',
                    }}
                >
                    {SuccessStatus.includes(status) ? (
                        <CheckCircle fontSize="large" />
                    ) : (
                        <Close fontSize="large" />
                    )}
                </Stack>
                <Typography variant="h5" fontWeight={800}>
                    Authentication{' '}
                    {![...SuccessStatus, ...FailureStatus].includes(status) &&
                        'Pending'}
                    {SuccessStatus.includes(status) && 'Done'}
                    {FailureStatus.includes(status) && 'Failed'}!
                </Typography>
            </Stack>
        </Stack>
    )
}
