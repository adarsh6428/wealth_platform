import { Box, Card, Grid, Stack, Typography, useTheme } from '@mui/material'

export const ProfileOverview = () => {
    const theme = useTheme()

    return (
        <Grid container spacing={2}>
            <Grid item xs={6}>
                <Typography>This Month&apos;s Sales Performance</Typography>
                <Card>
                    <Box>
                        <Typography>Longest Sales Streak: 5 days</Typography>
                    </Box>
                </Card>
            </Grid>
            <Grid item xs={6}>
                <Typography>Progress on Goals</Typography>
                <Card>
                    <Stack flexDirection="row">
                        <Typography>1</Typography>/3
                    </Stack>
                    <Typography>Goals Acheived</Typography>
                    <Stack flexDirection="row" gap={2}>
                        <Box component="img" src="/assets/icons/home.svg" />
                        <Typography>Training and Certification</Typography>
                        <Box component="img" src="/assets/icons/home.svg" />
                    </Stack>
                    <Stack flexDirection="row" gap={2}>
                        <Box component="img" src="/assets/icons/home.svg" />
                        <Typography>Average Premium Increase</Typography>
                        <Box component="img" src="/assets/icons/home.svg" />
                    </Stack>
                    <Stack flexDirection="row" gap={2}>
                        <Box component="img" src="/assets/icons/home.svg" />
                        <Typography>Cross-Selling Objective</Typography>
                        <Box component="img" src="/assets/icons/home.svg" />
                    </Stack>
                </Card>
            </Grid>
        </Grid>
    )
}
