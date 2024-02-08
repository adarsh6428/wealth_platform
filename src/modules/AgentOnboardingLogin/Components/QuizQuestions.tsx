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
import { useUpdateAgent, useUserQuestionAnswers } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { IQuizSelectedAnswers, useQuizOnboarding } from '..'

export const QuizQuestion = () => {
    const theme = useTheme()
    const { postUserQuestionAnswer } = useQuizOnboarding()
    const { questionAnswerData, getUserQuestionAnswers } =
        useUserQuestionAnswers()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { isDesktop } = useViewPort()
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [openCongDialog, setOpenCongDialog] = useState<boolean>(false)
    const [selectedAnswers, setSelectedAnswers] = useState<
        IQuizSelectedAnswers[]
    >([])

    // console.log(questionAnswerData)

    useEffect(() => {
        if (agentDetailAPI?.userId) {
            getUserQuestionAnswers.mutate({
                userId: agentDetailAPI?.userId ?? '',
                isRandom: '1',
            })
        }
        // console.log(selectedAnswers)
        setSelectedAnswers(() => {
            const processedQuestions = new Set<number>()
            return questionAnswerData.reduce((acc, curr) => {
                // Check if the question has already been processed
                if (!processedQuestions.has(curr.questionID)) {
                    const answers = curr.answers.filter(
                        (answer) => answer.istrue === 1
                    )
                    answers.forEach((answer) => {
                        acc.push({
                            answerid: answer.questansid,
                            userid: agentDetailAPI?.userId ?? '',
                            questionid: curr.questionID,
                        })
                    })
                    processedQuestions.add(curr.questionID)
                }
                return acc
            }, [] as IQuizSelectedAnswers[])
        })

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [agentDetailAPI?.userId, questionAnswerData.length])

    const { updateAgentDetail } = useUpdateAgent()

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

            const answerObjIndex = prevState.findIndex(
                (answer) => answer.questionid === questionid
            )
            if (answerObjIndex > -1) {
                newSelectedAnswers[answerObjIndex] = {
                    answerid,
                    userid: agentDetailAPI?.userId ?? '',
                    questionid,
                }
            } else {
                newSelectedAnswers.push({
                    answerid,
                    userid: agentDetailAPI?.userId ?? '',
                    questionid,
                })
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

        postUserQuestionAnswer.mutate(
            [
                {
                    answerid,
                    userid: agentDetailAPI?.userId ?? '',
                    questionid,
                },
            ],
            {
                onSuccess: () => {},
            }
        )
    }

    // console.log(selectedAnswers)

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

    // const dotsColors = (answers: Answer) => 'red'

    const dotsColors = (questionid: number) => {
        console.log(selectedAnswers)

        // return theme.palette.common.lightGreen2 ?? 'red'

        //     // if(answers.questansid)
        //     //     if (index === currentQuestion) {
        //     //         return theme.palette.common.white
        //     //     }
        //     //     let isAnswerSelected = selectedAnswers.find(answer => answer.questionid === )
        //     //     if (questionAnswerData[index].answers.map(answer => answer.istrue === ))
        //     //     // if (
        //     //     //     selectedAnswers[index] &&
        //     //     //     Object.keys(selectedAnswers[index]).length === 0
        //     //     // ) {
        //     //     //     return '#5b666b'
        //     //     // }
        //     return theme.palette.common.lightGreen2 ?? ''
    }

    return (
        <QuizQuestionStyles>
            <Container>
                <Typography variant="h2" className="quiz-title">
                    Let&apos;s understand you a bit more...
                </Typography>
                <Stack className="quiz-container">
                    <Box className="quiz-question-container">
                        {getUserQuestionAnswers.isLoading ? (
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
                            questionAnswerData.map(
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
                                                                selectedAnswers.find(
                                                                    (ele) =>
                                                                        ele.answerid ===
                                                                        option.questansid
                                                                ) && 'selected'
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

                        <Typography variant="body2" sx={{ mt: 2 }}>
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

                        {currentQuestion + 1 < questionAnswerData.length && (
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
                    {questionAnswerData.map((question, index) => (
                        <Box
                            key={question.questionID}
                            onClick={() => handleDotClick(index)}
                            className={`dot ${
                                index === currentQuestion && 'active'
                            }`}
                            // style={{
                            //     background: dotsColors(question.questionID),
                            // }}
                        />
                    ))}
                </Box>

                <OnboardingSuccessDialog open={openCongDialog} />
            </Container>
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

                <Typography variant="h3" className="dialog-title">
                    {`Thank you for your interest & submitting the form, ${agentDetailAPI?.firstName}!`}
                </Typography>

                <Typography variant="body2" className="dialog-bold-txt">
                    Your form has been submitted to one of our managers, You
                    will hear back from us soon.
                </Typography>

                <Typography variant="body2">
                    Manager: Vikram Sharma, Mumbai | +91 8343 31 3913
                </Typography>

                <Divider className="dialog-divider" />

                <Typography variant="body2" className="dialog-bold-txt">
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
        fontWeight: 900,
        lineHeight: '40px',
        maxWidth: 500,
        textAlign: 'center',
    },
    '.dialog-bold-txt': {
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
        paddingLeft: theme.spacing(4),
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
        position: 'fixed',
        bottom: 0,
        width: '-webkit-fill-available',
        padding: theme.spacing(2),
        background: theme.palette.background.default,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
}))
