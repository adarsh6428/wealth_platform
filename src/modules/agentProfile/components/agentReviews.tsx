import { yupResolver } from '@hookform/resolvers/yup'
import { Check, StarOutlineOutlined, StarOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Dialog,
    Rating,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { TextInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable, yup } from 'src/utilities'

export const AgentReviews = () => {
    // const navigate = useNavigate()
    // const { loggedInData: userLoggedInData } = useLoginStore()
    const theme = useTheme()
    const [value, setValue] = useState<number | null>(5)
    const [transactionDetails, setTransactionDetails] =
        useState<Nullable<IAgentData>>()
    const [searchParams, setSearchParams] = useSearchParams()
    const proposalUniqueId = searchParams.get('proposalUniqueId')
    const { customerId } = useParams()
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false)

    interface ISaveReviewLogData {
        rating: string
        reviewtext: string | undefined
        idvalue: string
        reviewfor: string
        userid: string
    }
    interface IAgentData {
        productLOB: string
        productName: string
        userId: string
        userName: string
    }
    const agentReviewForm = useForm({
        mode: 'all',
        // defaultValues:{},
        resolver: yupResolver(
            yup.object({
                starRating: yup
                    .number()
                    .required('Rating is required')
                    .min(1, 'select star'),
                remark: yup.string(),
            })
        ),
    })

    const getTransactionDetails = useQuery(
        ['getTransactionDetails'],
        () =>
            authAxios.get(
                getApiUrl('getTransactionDetails', {
                    Proposaluniqueid: proposalUniqueId ?? 'P326128733257',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response
                setTransactionDetails(resData)
            },
        }
    )

    const saveReviewLogData = useMutation(
        ['saveReviewLog'],
        (values: ISaveReviewLogData) =>
            authAxios.post(getApiUrl('saveReviewLog'), values),
        {
            onSuccess: () => {
                setOpenSuccessDialog(true)
            },
            // onError: () => {
            // },
        }
    )

    const handleSubmitReview = agentReviewForm.handleSubmit(
        (data) => {
            // console.log(values)
            saveReviewLogData?.mutate({
                rating: data.starRating.toString() ?? '',
                reviewtext: data.remark ?? '',
                idvalue: customerId ?? 'CUST00134891',
                reviewfor: 'CUSTOMER',
                userid: transactionDetails?.userId ?? 'US654321',
            })
        },
        (err) => console.error(err)
    )

    // console.log(agentReviewForm.watch())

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
                                    onClick={handleSubmitReview}
                                >
                                    SUBMIT REVIEW
                                </Button>
                            </Stack>
                        </FormProvider>
                    </Container>
                    <ReviewSubmittedSuccess
                        openDialog={openSuccessDialog}
                        onClose={() => {
                            setOpenSuccessDialog(false)
                        }}
                    />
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

interface IDialogProps {
    openDialog: boolean
    onClose: () => void
}

function ReviewSubmittedSuccess({ openDialog, onClose }: IDialogProps) {
    const { isMobile } = useViewPort()

    return (
        <Dialog
            open={openDialog}
            fullScreen={isMobile}
            PaperProps={{
                sx: {
                    bgcolor: 'background.default',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                },
            }}
        >
            <Container sx={{ px: 0 }}>
                <Stack px={2} pb={5}>
                    <Stack
                        sx={{
                            borderRadius: '50%',
                            my: 2,
                            alignSelf: 'center',
                            height: 100,
                            width: 100,
                            backgroundColor: '#00BF4D',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Check sx={{}} />
                    </Stack>
                    <Box fontSize={24} fontWeight="fontWeightBold">
                        Your review has been submitted successfully!
                    </Box>
                    <Typography
                        variant="body2"
                        color="common.lightgrey"
                        sx={{ mt: 2, mb: 3 }}
                    >
                        Thank you for your feedback. We value your input and are
                        committed to improving.
                    </Typography>
                </Stack>
            </Container>
        </Dialog>
    )
}
