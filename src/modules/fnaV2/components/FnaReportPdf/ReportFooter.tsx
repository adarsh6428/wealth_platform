import { useTheme } from '@mui/material'
import { format } from 'date-fns'
import { useCustomerContext } from 'src/providers'

export const ReportFooter = ({ page }: { page: number }) => {
    const theme = useTheme()
    const { customerData } = useCustomerContext()
    return (
        <div
            style={{
                marginTop: 'auto',
                padding: '8px 20px',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                backgroundColor: theme.palette.primary.dark,
            }}
        >
            <p
                style={{
                    margin: 0,
                    fontSize: 12,
                    fontWeight: 400,
                }}
            >
                {customerData?.firstName} x WealthRight (as on{' '}
                {format(new Date(), 'd-MMM-yyyy')})
            </p>
            <p
                style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: 700,
                }}
            >
                {page}/7
            </p>
        </div>
    )
}
