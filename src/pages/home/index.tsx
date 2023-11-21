import { Button, Stack } from '@mui/material'
import { useAddClientContext } from 'src/providers'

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
            <Button href="/cee32/fna" variant="contained" color="info">
                FNA
            </Button>
            <Button href="/goals" variant="contained" color="info">
                Goals
            </Button>
            <Button
                href="/1234/health-insurance-plan"
                variant="contained"
                color="info"
            >
                Health Insurance
            </Button>
        </Stack>
    )
}
