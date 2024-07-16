import { useTheme } from '@mui/material'
import { InsuranceAuthFooter } from './Footer'
import { InsuranceAuthHeader } from './Header'

export const InsuranceAuthorisation = () => {
    const theme = useTheme()

    return (
        <>
            <InsuranceAuthHeader />
            <InsuranceAuthFooter />
        </>
    )
}
