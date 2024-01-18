/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Stack } from '@mui/material'

export const Test = () => (
    <Stack gap={5}>
        <Button
            onClick={() =>
                window.flutter_inappwebview
                    ?.callHandler('getSuportedBioMetrics')
                    .then((res: any) => {
                        console.log('getSuportedBioMetricsRes', res)
                    })
            }
            variant="contained"
            color="info"
        >
            Test Button getSuportedBioMetrics
        </Button>
        <Button
            onClick={() =>
                window.flutter_inappwebview
                    ?.callHandler('initiateTouchId')
                    .then((res: any) => {
                        console.log('initiateTouchIdRes', res)
                    })
            }
            variant="contained"
            color="info"
        >
            Test Button initiateTouchId
        </Button>
        <Button
            onClick={() =>
                window.flutter_inappwebview
                    ?.callHandler('InitiateFaceId')
                    .then((res: any) => {
                        console.log('InitiateFaceIdRes', res)
                    })
            }
            variant="contained"
            color="info"
        >
            Test Button InitiateFaceId
        </Button>
    </Stack>
)
