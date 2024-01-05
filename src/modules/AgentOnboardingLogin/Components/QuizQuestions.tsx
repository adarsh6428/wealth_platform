/* eslint-disable jsx-a11y/no-static-element-interactions */
import { East, North, South, West } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Dialog,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { Fragment, useState } from 'react'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { quizQuestion } from './QuizQuestion.constant'

export const QuizQuestion = () => {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswers, setSelectedAnswers] = useState<string[]>(
        Array(quizQuestion.length).fill('')
    )
    const [openCongDialog, setOpenCongDialog] = useState<boolean>(false)

    const showHideCongratulationsDialog = () => {
        setOpenCongDialog((prev) => !prev)
    }

    const handleSelectedAnswer = (option: string, index: number) => {
        setSelectedAnswers((prevState) => {
            const newSelectedAnswers = [...prevState]
            newSelectedAnswers[index] = option

            if (
                newSelectedAnswers.length === quizQuestion.length &&
                newSelectedAnswers.every(Boolean)
            ) {
                showHideCongratulationsDialog()
            }

            return newSelectedAnswers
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

    const dotsColors = (index: number) =>
        index === currentQuestion
            ? theme.palette.common.white
            : selectedAnswers[index]
              ? '#5ecc76'
              : '#5b666b'

    return (
        <QuizQuestionStyles>
            <Container>
                <Typography variant="h2" className="quiz-title">
                    Let&apos;s understand you a bit more...
                </Typography>
                <Stack className="quiz-container">
                    <Box className="quiz-question-container">
                        {quizQuestion.map(
                            (question, index) =>
                                index === currentQuestion && (
                                    <Fragment key={question.id}>
                                        <Typography
                                            variant="h4"
                                            className="question"
                                        >
                                            {question.que}
                                        </Typography>
                                        <Stack
                                            className="options"
                                            flexDirection="row"
                                        >
                                            {question.options.map((option) => (
                                                <Button
                                                    key={option}
                                                    className={`${
                                                        option ===
                                                            selectedAnswers[
                                                                currentQuestion
                                                            ] && 'selected'
                                                    }`}
                                                    onClick={() => {
                                                        handleSelectedAnswer(
                                                            option,
                                                            index
                                                        )
                                                    }}
                                                >
                                                    {option}
                                                </Button>
                                            ))}
                                        </Stack>
                                    </Fragment>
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

                        {currentQuestion + 1 < quizQuestion.length && (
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
                    {quizQuestion.map((question, index) => (
                        // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                        <span
                            key={question.id}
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

                <OnboardingSuccessDialog open={openCongDialog} />
            </Container>
        </QuizQuestionStyles>
    )
}

export const OnboardingSuccessDialog = ({ open }: { open: boolean }) => {
    const { agentDetailAPI } = useAgentBoardingContext()

    return (
        <Dialog
            fullWidth
            maxWidth="md"
            open={open}
            PaperProps={{
                style: {
                    background: '#003A4A',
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
                    {`Thank you for your interest & submitting the form, ${agentDetailAPI?.firstName}`}
                    !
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
    height: 'calc(100vh - 120px)',
    background: 'url(/assets/images/agent-quiz-bg.png)',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'top right',
    '.quiz-title': {
        marginTop: '150px',
        fontWeight: 700,
    },
    '.quiz-container': {
        marginTop: '150px',
        flexDirection: 'column',
        gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
        },
        '.quiz-question-container': {
            flex: 1,
            '& .question': {
                marginTop: theme.spacing(2.5),
                marginBottom: theme.spacing(2.5),
                fontWeight: 900,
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
        marginTop: '120px',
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
}))
