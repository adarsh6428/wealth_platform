import { East, North, South, West } from '@mui/icons-material'
import {
    Box,
    Button,
    CircularProgress,
    Container,
    Dialog,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { Fragment, useEffect, useState } from 'react'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { IQuizSelectedAnswers, useQuizOnboarding } from '..'

export const QuizQuestion = () => {
    const theme = useTheme()
    const { quizQuestions, getQuizQuestions, postUserQuestionAnswer } =
        useQuizOnboarding()
    const { isDesktop } = useViewPort()
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [openCongDialog, setOpenCongDialog] = useState<boolean>(false)
    const [selectedAnswers, setSelectedAnswers] = useState<
        IQuizSelectedAnswers[]
    >([])

    useEffect(() => {
        if (getQuizQuestions.isFetched) {
            setSelectedAnswers(Array(quizQuestions.length).fill({}))
        }
    }, [getQuizQuestions.isFetched, quizQuestions.length])

    const { updateAgentDetail } = useUpdateAgent()
    const { agentDetailAPI } = useAgentBoardingContext()

    const showHideCongratulationsDialog = () => {
        setOpenCongDialog((prev) => !prev)
    }

    const [areAllQuestionsDone, setAreAllQuestionsDone] =
        useState<boolean>(false)

    const handleSelectedAnswer = (
        answerid: number,
        questionid: number,
        index: number
    ) => {
        setSelectedAnswers((prevState) => {
            const newSelectedAnswers = [...prevState]

            newSelectedAnswers[index] = {
                answerid,
                userid: agentDetailAPI?.userId ?? '',
                questionid,
            }

            if (
                newSelectedAnswers.every(
                    (obj) => !Object.values(obj).every((value) => value === '')
                )
            ) {
                setAreAllQuestionsDone(true)
            } else {
                setAreAllQuestionsDone(false)
            }
            return newSelectedAnswers
        })
    }

    const quizSaveProceed = () => {
        postUserQuestionAnswer.mutate(selectedAnswers, {
            onSuccess: () => {
                updateAgentDetail.mutate(
                    {
                        userId: agentDetailAPI?.userId ?? '',
                        loggedUserID: agentDetailAPI?.userId ?? '',
                        stagecode: 'APED',
                    },
                    {
                        onSuccess: () => {
                            showHideCongratulationsDialog()
                        },
                    }
                )
            },
        })
    }

    const handleNextQuestion = () => {
        setCurrentQuestion(currentQuestion + 1)
    }

    const handlePreviousQuestion = () => {
        setCurrentQuestion(currentQuestion - 1)
    }

    const handleDotClick = (index: number) => {
        setCurrentQuestion(index)
    }

    const dotsColors = (index: number) => {
        let col = ''
        if (index === currentQuestion) {
            col = theme.palette.common.white
        } else if (
            selectedAnswers[index] &&
            Object.keys(selectedAnswers[index]).length === 0
        ) {
            col = '#5b666b'
        } else {
            col = theme.palette.common.lightGreen2 ?? ''
        }

        return col
    }

    return (
        <QuizQuestionStyles>
            <Container>
                <Typography variant="h2" className="quiz-title">
                    Let&apos;s understand you a bit more...
                </Typography>
                <Stack className="quiz-container">
                    <Box className="quiz-question-container">
                        {getQuizQuestions.isLoading ? (
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    my: 4,
                                }}
                            >
                                <CircularProgress
                                    sx={{ color: theme.palette.common.white }}
                                />
                            </Box>
                        ) : (
                            quizQuestions.map(
                                (question, index) =>
                                    index === currentQuestion && (
                                        <Fragment key={question.questionID}>
                                            <Typography
                                                variant="h4"
                                                className="question"
                                            >
                                                {question.questionDesc}
                                            </Typography>
                                            <Stack
                                                className="options"
                                                flexDirection="row"
                                            >
                                                {question.answers.map(
                                                    (option) => (
                                                        <Button
                                                            key={
                                                                option.questansid
                                                            }
                                                            className={`${
                                                                option.questansid ===
                                                                    selectedAnswers[
                                                                        currentQuestion
                                                                    ]
                                                                        ?.answerid &&
                                                                'selected'
                                                            }`}
                                                            onClick={() => {
                                                                handleSelectedAnswer(
                                                                    option.questansid,
                                                                    option.questionid,
                                                                    index
                                                                )
                                                            }}
                                                        >
                                                            {option.answer}
                                                        </Button>
                                                    )
                                                )}
                                            </Stack>
                                        </Fragment>
                                    )
                            )
                        )}

                        <Typography className="sub-text" variant="body2">
                            Select the option that best applies to you
                        </Typography>
                    </Box>

                    <Stack
                        className={`next-prev-btns ${
                            currentQuestion === 0 && 'align-end'
                        }`}
                    >
                        {currentQuestion > 0 && (
                            <Button
                                variant="text"
                                onClick={() => handlePreviousQuestion()}
                            >
                                {isDesktop ? <North /> : <West />}
                            </Button>
                        )}

                        {currentQuestion + 1 < quizQuestions.length && (
                            <Button
                                variant="text"
                                onClick={() => handleNextQuestion()}
                            >
                                {isDesktop ? <South /> : <East />}
                            </Button>
                        )}
                    </Stack>
                </Stack>

                <Box className="dots">
                    {quizQuestions.map((question, index) => (
                        <Box
                            key={question.questionID}
                            onClick={() => handleDotClick(index)}
                            className={`dot ${
                                index === currentQuestion && 'active'
                            }`}
                            style={{
                                background: dotsColors(index),
                            }}
                        />
                    ))}
                </Box>

                <Stack className="footer-btns">
                    <Box>
                        <Button variant="text">Continue Later</Button>
                    </Box>
                    <Box>
                        <Button
                            variant="contained"
                            disabled={!areAllQuestionsDone}
                            onClick={quizSaveProceed}
                        >
                            Save and Proceed
                        </Button>
                    </Box>
                </Stack>
                <OnboardingSuccessDialog open={openCongDialog} />
            </Container>
        </QuizQuestionStyles>
    )
}

export const OnboardingSuccessDialog = ({ open }: { open: boolean }) => {
    const theme = useTheme()
    const { agentDetailAPI } = useAgentBoardingContext()

    return (
        <Dialog
            fullWidth
            maxWidth="md"
            open={open}
            PaperProps={{
                style: {
                    background: theme.palette.common.darkBlue,
                },
            }}
        >
            <OnboardingSuccessDialogStyles>
                <Box
                    height={103}
                    width={94}
                    justifyContent="center"
                    component="img"
                    src="/assets/images/logo.svg"
                />

                <Typography className="dialog-title">
                    {`Thank you for your interest & submitting the form, ${agentDetailAPI?.firstName}!`}
                </Typography>

                <Typography className="dialog-bold-txt">
                    Your form has been submitted to one of our managers, You
                    will hear back from us soon.
                </Typography>

                <Typography className="dialog-txt">
                    Manager: Vikram Sharma, Mumbai | +91 8343 31 3913
                </Typography>

                <Divider className="dialog-divider" />

                <Typography className="dialog-bold-txt">
                    Stay tuned for further updates on your email and SMS.
                </Typography>

                <Button
                    variant="text"
                    className="close-item"
                    href="/agent-onboarding/logout"
                >
                    LOG OUT
                </Button>
            </OnboardingSuccessDialogStyles>
        </Dialog>
    )
}

const OnboardingSuccessDialogStyles = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    alignItems: 'center',
    padding: '100px 0',
    '.big-tick-icon': {
        padding: theme.spacing(4),
        background: theme.palette.common.lightGreen,
    },
    '.dialog-title': {
        fontSize: theme.spacing(4),
        fontWeight: 900,
        lineHeight: '40px',
        maxWidth: 500,
        textAlign: 'center',
    },
    '.dialog-bold-txt': {
        fontSize: theme.spacing(1.8),
        fontWeight: 700,
        maxWidth: 500,
        textAlign: 'center',
    },
    '.dialog-txt': {
        fontSize: theme.spacing(1.7),
        fontWeight: 400,
    },
    '.dialog-divider': {
        background: theme.palette.common.white,
        height: '1px',
        width: '100%',
        maxWidth: '500px',
        opacity: '0.3',
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    '.close-item': {
        position: 'absolute',
        top: '24px',
        right: '24px',
        fontSize: '13px',
        fontWeight: 700,
        color: theme.palette.common.white,
    },
}))

const QuizQuestionStyles = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    background: 'url(/assets/images/agent-quiz-bg.png)',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'top right',
    '.quiz-title': {
        marginTop: '80px',
        fontWeight: 700,
    },
    '.quiz-container': {
        marginTop: '80px',
        flexDirection: 'column',
        gap: theme.spacing(2),
        background: theme.palette.background.default,
        padding: `${theme.spacing(6)} ${theme.spacing(4)}`,
        borderRadius: theme.spacing(4),
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
        },
        '.quiz-question-container': {
            flex: 1,
            '& .question': {
                marginTop: theme.spacing(2.5),
                marginBottom: theme.spacing(2.5),
                fontWeight: 900,
                lineHeight: 1.5,
            },
            '& .options': {
                gap: theme.spacing(1.5),
                flexWrap: 'wrap',
                '& button': {
                    flex: 1,
                    minWidth: '200px',
                    maxWidth: '250px',
                    fontWeight: 400,
                    fontSize: '1em',
                    textTransform: 'initial',
                    background: theme.palette.primary.dark,
                    border: `1px solid ${theme.palette.info.main}`,
                    '&.selected': {
                        background: theme.palette.info.main,
                    },
                },
            },
        },
        '.sub-text': {
            marginTop: theme.spacing(2),
        },
        '.next-prev-btns': {
            flexDirection: 'row',
            justifyContent: 'space-between',
            [theme.breakpoints.up('md')]: {
                flexDirection: 'column',
            },
            '&.align-end': {
                flexDirection: 'row-reverse',
                [theme.breakpoints.up('md')]: {
                    flexDirection: 'column-reverse',
                },
            },
        },
    },
    '.dots': {
        marginTop: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(1),
        '& .dot': {
            cursor: 'pointer',
            display: 'inline-block',
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            transition: '0.1s',
            '&.active': {
                width: '15px',
                height: '15px',
            },
        },
    },
    '.footer-btns': {
        position: 'absolute',
        bottom: 0,
        width: 'calc(100% - 100px)',
        right: 0,
        padding: theme.spacing(2),
        background: theme.palette.background.default,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
}))
