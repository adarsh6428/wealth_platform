import { useSearchParams } from 'react-router-dom'
import { ProposalForm, ReviewProposal } from './components'

export const Proposal = () => {
    const [searchParams] = useSearchParams()

    const shouldShowReview = searchParams.get('review') === 'true'
    if (shouldShowReview) {
        return <ReviewProposal />
    }
    return <ProposalForm />
}
