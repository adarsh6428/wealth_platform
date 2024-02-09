import { Stack, Typography } from '@mui/material'
import { format } from 'date-fns'

export const ReportFooter = ({ page }: { page: number }) => (
    <Stack
        py={1}
        px={2.5}
        direction="row"
        justifyContent="space-between"
        bgcolor="primary.dark"
    >
        <Typography variant="caption">
            Ashwini x WealthRight (as on {format(new Date(), 'd-MMM-yyyy')})
        </Typography>
        <Typography variant="body2" fontWeight={700}>
            {page}/4
        </Typography>
    </Stack>
)
