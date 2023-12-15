import { ProposalProvider } from 'src/providers/proposal'
import { ProposalForm } from './components'

export const Proposal = () => (
    <ProposalProvider>
        <ProposalForm />
    </ProposalProvider>
)
