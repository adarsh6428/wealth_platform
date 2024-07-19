import { StarOutlineOutlined, StarOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Rating,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { TextInput } from 'src/components'
import { useAgentReviews } from '../../hooks'
import { ReviewSuccessDialog } from './ReviewSuccessDialog'

export const AgentReviews = () => {
    const theme = useTheme()
    const {
        transactionDetails,
        handleSubmitReview,
        agentReviewForm,
        openSuccessDialog,
        errorMessage,
        isReviewGivenByCustomer,
    } = useAgentReviews()

    return (
        <Container sx={{ px: 0 }}>
            <AgentReviewStyles>
                <Container sx={{ px: 0 }}>
                    <Box
                        sx={{
                            background: theme.palette.primary.dark,
                            p: 3,
                        }}
                    >
                        <Stack gap={3}>
                            <Box
                                justifyContent="center"
                                component="img"
                                alt="wealth-right"
                                src="/assets/images/logo.svg"
                                width={41}
                                height={45}
                            />
                            <Typography variant="h4">
                                How was your experience with our advisor?
                            </Typography>
                        </Stack>
                    </Box>
                    <Container>
                        <Typography
                            variant="body2"
                            color={theme.palette.common.lightgrey}
                            sx={{ mt: 2, mb: 3 }}
                        >
                            You recently purchased{' '}
                            {transactionDetails?.productName} from us via{' '}
                            {transactionDetails?.userName}.
                        </Typography>
                        <FormProvider {...agentReviewForm}>
                            <Rating
                                name="starRating"
                                defaultValue={0}
                                precision={0.5}
                                icon={<StarOutlined fontSize="inherit" />}
                                emptyIcon={
                                    <StarOutlineOutlined fontSize="inherit" />
                                }
                                sx={{
                                    justifyContent: 'space-between',
                                    width: '100%',
                                    '& .MuiRating-pristine': {
                                        display: 'none',
                                    },
                                }}
                                size="large"
                                onChange={(event, newValue) => {
                                    agentReviewForm.setValue(
                                        'starRating',
                                        newValue ?? 0
                                    )
                                    agentReviewForm.clearErrors('starRating')
                                }}
                            />
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ mt: 2, mb: 2 }}
                            >
                                <Typography
                                    variant="body2"
                                    color={theme.palette.common.lightgrey}
                                >
                                    Not pleasant
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color={theme.palette.common.lightgrey}
                                >
                                    Very pleasant
                                </Typography>
                            </Stack>
                            {agentReviewForm.formState.errors.starRating
                                ?.message ? (
                                <Typography className="error-text" pb={1}>
                                    {
                                        agentReviewForm.formState.errors
                                            .starRating?.message as string
                                    }
                                </Typography>
                            ) : null}
                            <TextInput
                                name="remark"
                                label="Any points that you would want to mention?*"
                                placeholder="Enter remarks (optional)"
                                type="text"
                                fullWidth
                                sx={{
                                    backgroundColor: 'background.paper',
                                    borderRadius: 3,
                                }}
                                minRows={6}
                                multiline
                            />
                            {errorMessage && (
                                <Typography
                                    color="error"
                                    variant="body2"
                                    mt={2}
                                >
                                    {errorMessage}
                                </Typography>
                            )}
                            <Stack className="footer-btn">
                                <Button
                                    sx={{ flex: 1 }}
                                    variant="contained"
                                    color="info"
                                    onClick={handleSubmitReview}
                                    disabled={isReviewGivenByCustomer}
                                >
                                    SUBMIT REVIEW
                                </Button>
                            </Stack>
                        </FormProvider>
                    </Container>
                    <ReviewSuccessDialog openDialog={openSuccessDialog} />
                </Container>
            </AgentReviewStyles>
        </Container>
    )
}

const AgentReviewStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    '& .MuiRating-iconFilled': {
        color: theme.palette.info.light, // Blue color for filled stars
    },
    '& .MuiRating-iconEmpty': {
        color: theme.palette.info.light, // Blue color for empty stars
    },
    '& .MuiRating-iconHover': {
        color: theme.palette.info.light, // Blue color for hovered stars
    },
    '.footer-btn': {
        position: 'fixed',
        bottom: 0,
        width: '100%',
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            position: 'relative',
        },
    },
    '.error-text': {
        color: '#ED4D46',
        fontSize: theme.spacing(1.75),
    },
}))
