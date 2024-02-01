import { Button, Stack } from '@mui/material'
import { useAddClientContext } from 'src/providers'

const CUSTOMER_ID = 'CUST00000094'
export default function Home() {
    const { setIsAddClientOpen } = useAddClientContext()
    return (
        <Stack
            padding={2}
            gap={2}
            height="100%"
            width="100%"
            direction="column"
        >
            <Button
                variant="contained"
                color="info"
                onClick={() => {
                    setIsAddClientOpen(true)
                }}
            >
                Add Client
            </Button>
            <Button
                href="/CUST00000803/profile"
                variant="contained"
                color="info"
            >
                Client Profile
            </Button>
            <Button
                href={`/${CUSTOMER_ID}/fna`}
                variant="contained"
                color="info"
            >
                FNA
            </Button>
            <Button
                href={`/${CUSTOMER_ID}/goals`}
                variant="contained"
                color="info"
            >
                Goals
            </Button>
            <Button
                href={`/${CUSTOMER_ID}/recommendations`}
                variant="contained"
                color="info"
            >
                Mutual Funds
            </Button>
            <Button
                href={`/${CUSTOMER_ID}/life-insurance`}
                variant="contained"
                color="info"
            >
                Life insurance
            </Button>
            <Button
                href={`/${CUSTOMER_ID}/health-insurance`}
                variant="contained"
                color="info"
            >
                Health Insurance
            </Button>
            <Button
                href={`/mutual-funds/holdings/${CUSTOMER_ID}/T00035`}
                variant="contained"
                color="info"
            >
                Holdings
            </Button>
        </Stack>
    )
}
