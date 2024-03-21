import { Close } from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Typography,
    useTheme,
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { UseQueryResult } from 'react-query'
import { IQuestion } from 'src/utilities'

export const AgentQuestionAnswers = ({
    open,
    handleClose,
    getUserQuestionAnswers,
    questionAnswerData,
}: {
    open: boolean
    handleClose: () => void
    getUserQuestionAnswers: UseQueryResult<AxiosResponse, unknown>
    questionAnswerData: IQuestion[]
}) => {
    const theme = useTheme()
    return (
        <Dialog
            open={open}
            onClose={handleClose}
            PaperProps={{
                style: {
                    borderRadius: '20px',
                },
            }}
        >
            <DialogTitle sx={{ m: 0, p: 3 }} id="customized-dialog-title">
                Psychometric Analysis - Test Answers
            </DialogTitle>
            <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={{
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    color: (theme) => theme.palette.grey[500],
                }}
            >
                <Close />
            </IconButton>
            <DialogContent
                sx={{
                    minWidth: '600px',
                    padding: theme.spacing(3),
                    paddingTop: 0,
                }}
            >
                {getUserQuestionAnswers.isLoading ? (
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            my: 4,
                        }}
                    >
                        <CircularProgress
                            sx={{
                                color: theme.palette.common.white,
                            }}
                        />
                    </Box>
                ) : (
                    questionAnswerData.map((question, index) => (
                        <Box
                            key={question.questionID}
                            sx={{
                                borderBottom:
                                    index === questionAnswerData.length - 1
                                        ? '0 !important'
                                        : '1px solid #f3f3f3',
                                py: 1.5,
                            }}
                        >
                            <Typography variant="body2">
                                {question.questionDesc}
                            </Typography>
                            <Typography variant="h6">
                                {question.answers.map(
                                    (answers) =>
                                        answers.istrue === 1 && answers.answer
                                )}
                            </Typography>
                        </Box>
                    ))
                )}
            </DialogContent>
        </Dialog>
    )
}
