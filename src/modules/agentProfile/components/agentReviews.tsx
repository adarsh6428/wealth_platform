import { yupResolver } from '@hookform/resolvers/yup'
import { Star, StarBorder } from '@mui/icons-material'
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
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { TextInput } from 'src/components'
import { useLoginStore } from 'src/providers'
import { yup } from 'src/utilities'

export const AgentReviews = () => {
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const theme = useTheme()
    const [value, setValue] = useState<number | null>(5)

    const agentReviewForm = useForm({
        mode: 'all',
        // defaultValues:{},
        resolver: yupResolver(
            yup.object({
                starRating: yup.number().required('Rating is required'),
                remark: yup.string(),
            })
        ),
    })
    console.log(agentReviewForm.watch())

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
                            You recently purchased &lt;Aditya Birla&gt;’s Health
                            Insurance from us via &lt;Rohan Sharma&gt;.
                        </Typography>
                        {/* <Rating
                            name="size-large"
                            value={value}
                            onChange={(event, newValue) => {
                                setValue(newValue)
                            }}
                            sx={{ gap: 8 }}
                        /> */}
                        <FormProvider {...agentReviewForm}>
                            <Rating
                                name="starRating"
                                defaultValue={0}
                                getLabelText={(value: number) =>
                                    `${value} Star${value !== 1 ? 's' : ''}`
                                }
                                precision={0.5}
                                icon={<Star fontSize="inherit" />}
                                emptyIcon={<StarBorder fontSize="inherit" />}
                                sx={{
                                    justifyContent: 'space-between',
                                    width: '100%',
                                }}
                                size="large"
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
                            <TextInput
                                name="remark"
                                label="Any points that you would want to mention?*"
                                placeholder="Enter remarks (optional)"
                                type="text"
                                fullWidth
                                maxLength={40}
                                sx={{
                                    backgroundColor: 'background.paper',
                                    borderRadius: 3,
                                }}
                                minRows={6}
                                multiline
                            />
                            <Stack className="footer-btn">
                                <Button
                                    sx={{ flex: 1 }}
                                    variant="contained"
                                    color="info"
                                    // onClick={() => handleSubmitReview()}
                                >
                                    SUBMIT REVIEW
                                </Button>
                            </Stack>
                        </FormProvider>
                    </Container>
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
}))
