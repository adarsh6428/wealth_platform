import { Button, Dialog, Stack, Typography } from '@mui/material'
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
}

export const ConfirmationDialog: FC<IConfirmationDialogProps> = ({
    open,
    description,
    cancelText = 'Cancel',
    confirmText = 'Confirm',
    title = 'Are you sure you want to continue?',
    onClose,
    onConfirm,
}) => (
    <Dialog
        onClose={onClose}
        TransitionComponent={SlideUpTransition}
        open={open}
    >
        <Stack p={2} gap={2}>
            <Typography variant="h5">{title}</Typography>
            <Typography variant="body2">{description}</Typography>
            <Stack gap={2}>
                <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => {
                        onClose()
                        onConfirm()
                    }}
                >
                    {confirmText}
                </Button>
                <Button variant="contained" color="info" onClick={onClose}>
                    {cancelText}
                </Button>
            </Stack>
        </Stack>
    </Dialog>
)
