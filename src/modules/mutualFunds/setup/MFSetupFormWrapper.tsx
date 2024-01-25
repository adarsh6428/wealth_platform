import { MFSetupFormProvider } from 'src/providers'
import { FundSetupForm } from './mutualFundsSetup'

export const MFSetupFormWrapper = () => (
    <MFSetupFormProvider>
        <FundSetupForm />
    </MFSetupFormProvider>
)
