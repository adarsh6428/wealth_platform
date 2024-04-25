import { Close } from '@mui/icons-material'
import {
    Button,
    Dialog,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { useFnaGoalContext } from 'src/providers/fnaV2'
import { IFNAField, TRetirementSchema } from 'src/utilities'
import { RetirementQuestions } from '../constants/fnaV2.constants'
import { FnaQuestionFields } from './FnaQuestionFields'

export const RetirementDialog = ({
    onRetirementSubmit,
}: {
    onRetirementSubmit: (values: TRetirementSchema) => void
}) => {
    const {
        isAddRetirementOptionsOpen,
        setIsAddRetirementOptionsOpen,
        setRetirementData,
    } = useFnaGoalContext()
    const retirementQuestions = RetirementQuestions.fields as IFNAField[]
    const {
        trigger,
        reset,
        handleSubmit,
        formState: { isValid },
    } = useFormContext<TRetirementSchema>()
    const onClose = () => {
        setIsAddRetirementOptionsOpen(false)
    }
    const onCancel = async () => {
        const isValid = await trigger()
        if (!isValid) {
            reset()
            setRetirementData(null)
        }
        onClose()
    }
    const onSave = handleSubmit(
        (values) => {
            onRetirementSubmit(values)
            onClose()
        },
        (err) => console.log(err)
    )
    const theme = useTheme()
    return (
        <Dialog
            onClose={onCancel}
            open={isAddRetirementOptionsOpen}
            fullWidth
            PaperProps={{
                sx: {
                    overflowY: 'scroll',
                    borderRadius: 4,
                    p: 2,
                    display: 'grid',
                    gap: 2,
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                },
            }}
        >
            <Stack direction="column">
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Typography variant="h5" fontWeight={800}>
                        Retirement Details
                    </Typography>
                    <IconButton
                        onClick={onClose}
                        sx={{ color: theme.palette.info.light }}
                    >
                        <Close />
                    </IconButton>
                </Stack>
                {retirementQuestions?.map((item) => (
                    <FnaQuestionFields
                        label={item.label}
                        type={
                            item.type as 'radio' | 'dropdown' | 'currencyInput'
                        }
                        value={item.value}
                        key={item.value}
                        options={item.options ?? []}
                        placeholder={item.placeholder}
                        helpText={item.helpText}
                    />
                ))}
            </Stack>
            <Button
                onClick={onSave}
                variant="contained"
                disabled={!isValid}
                fullWidth
            >
                Save Details
            </Button>
        </Dialog>
    )
}
