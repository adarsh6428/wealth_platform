import {
    Button,
    Dialog,
    Stack,
    Typography,
    ButtonProps,
    TypographyProps,
} from '@mui/material'
import { FC } from 'react'
import { SlideUpTransition } from '../animations'

export interface IConfirmationDialogProps {
    open: boolean
    title: string
    description?: string
    cancelText: string
    confirmText: string
    onConfirm: () => void
    onClose: () => void
    buttonProps?: {
        confirmation?: ButtonProps

        cancel?: ButtonProps
    }
    typographyProps?: {
        title?: TypographyProps
        description?: TypographyProps
    }
}

export const ConfirmationDialog: FC<IConfirmationDialogProps> = ({
    open,
    description,
    cancelText = 'Cancel',
    confirmText = 'Confirm',
    title = 'Are you sure you want to continue?',
    buttonProps,
    typographyProps,
    onClose,
    onConfirm,
}) => (
    <Dialog
        onClose={onClose}
        TransitionComponent={SlideUpTransition}
        open={open}
        PaperProps={{
            sx: {
                borderRadius: 5,
            },
        }}
    >
        <Stack p={2} gap={2}>
            <Typography {...typographyProps?.title}>{title}</Typography>
            <Typography {...typographyProps?.description}>
                {description}
            </Typography>
            <Stack gap={2}>
                <Button
                    onClick={() => {
                        onClose()
                        onConfirm()
                    }}
                    sx={{ color: 'common.white' }}
                    {...buttonProps?.confirmation}
                >
                    {confirmText}
                </Button>
                <Button
                    variant={buttonProps?.cancel?.variant}
                    color={buttonProps?.cancel?.color}
                    onClick={onClose}
                    sx={{ color: 'common.white' }}
                >
                    {cancelText}
                </Button>
            </Stack>
        </Stack>
    </Dialog>
)
