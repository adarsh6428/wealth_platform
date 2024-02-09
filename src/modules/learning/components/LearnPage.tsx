import { CircularProgress, Stack } from '@mui/material'
import { isWebUrl } from 'src/utilities'
import { useLearn } from '..'

// note: this page is not in use
export const LearnPage = () => {
    const { userLearningLink, getUserLearningLink } = useLearn()
    return (
        <Stack minHeight="100dvh">
            {getUserLearningLink.isLoading && (
                <CircularProgress
                    sx={{
                        m: 'auto',
                    }}
                    color="secondary"
                    size={40}
                />
            )}
            {!!userLearningLink && isWebUrl(userLearningLink) && (
                <iframe
                    style={{
                        border: 'none',
                        height: 'calc(100dvh - 150px)',
                        // width: '100%',
                        overflow: 'hidden',
                    }}
                    height="100%"
                    // width="100%"
                    src={userLearningLink}
                    title="WealthRight Learning"
                />
            )}
        </Stack>
    )
}
