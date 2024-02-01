import { CheckCircle, Close } from '@mui/icons-material'
import { Stack, Typography } from '@mui/material'
import { useSearchParams } from 'react-router-dom'

export const AuthStatus = () => {
    const [searchParams] = useSearchParams()
    const status = searchParams.get('STATUS')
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
                        backgroundColor:
                            status !== 'N' ? 'success.light' : 'info.dark',

                        height: 100,
                        width: 100,
                        borderRadius: '50%',
                    }}
                >
                    {status !== 'N' ? (
                        <CheckCircle fontSize="large" />
                    ) : (
                        <Close fontSize="large" />
                    )}
                </Stack>
                <Typography variant="h5" fontWeight={800}>
                    Authentication {status !== 'N' ? 'Done' : 'Failed'}!
                </Typography>
            </Stack>
        </Stack>
    )
}
