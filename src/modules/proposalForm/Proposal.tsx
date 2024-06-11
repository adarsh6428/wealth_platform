import { useSearchParams } from 'react-router-dom'
import { ProposalProvider } from 'src/providers/proposal'
import { ProposalForm, ReviewProposal } from './components'

export const Proposal = () => {
    const [searchParams] = useSearchParams()

    const shouldShowReview = searchParams.get('review') === 'true'
    return (
        <ProposalProvider>
            {shouldShowReview ? <ReviewProposal /> : <ProposalForm />}
        </ProposalProvider>
    )
}
