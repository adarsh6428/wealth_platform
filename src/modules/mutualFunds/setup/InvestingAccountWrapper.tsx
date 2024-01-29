import { useMFSetupFormContext } from 'src/providers'
import { MutualFundsAccountSetup } from '.'
import { AuthenticateClient } from './components/AuthenticateClient'

export const InvestingAccountWrapper = () => {
    const { isEditInvestingAccount } = useMFSetupFormContext()

    return isEditInvestingAccount ? (
        <MutualFundsAccountSetup />
    ) : (
        <AuthenticateClient />
    )
}
