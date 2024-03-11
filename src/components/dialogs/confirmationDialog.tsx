import {
    Button,
    ButtonProps,
    Dialog,
    Stack,
    Typography,
    TypographyProps,
} from '@mui/material'
import { FC, PropsWithChildren } from 'react'
import { useOverrideFlutterBack } from 'src/hooks/useOverrideFlutterBack'
import { SlideUpTransition } from '../animations'

export interface IConfirmationDialogProps {
    open: boolean
    title: string
    description?: string
    cancelText: string
    confirmText: string
    icon?: React.ReactNode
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
    resetGoBack?: () => void
    children?: React.ReactNode
}

export const ConfirmationDialog: FC<
    PropsWithChildren<IConfirmationDialogProps>
> = ({
    open,
    description,
    cancelText = 'Cancel',
    confirmText = 'Confirm',
    title = 'Are you sure you want to continue?',
    buttonProps,
    typographyProps,
    onClose,
    onConfirm,
    icon,
    children,
    resetGoBack,
}) => {
    useOverrideFlutterBack({
        onBack: onClose,
        shouldOverride: open,
        defaultBack: resetGoBack,
    })
    return (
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
                <Stack justifyContent="center" alignItems="center">
                    {icon}
                </Stack>
                <Typography {...typographyProps?.title}>{title}</Typography>
                <Typography {...typographyProps?.description}>
                    {description}
                </Typography>
                {children}
                <Stack gap={2}>
                    <Button
                        onClick={() => {
                            onClose()
                            onConfirm()
                        }}
                        sx={{ color: 'common.white', fontSize: '0.875rem' }}
                        {...buttonProps?.confirmation}
                    >
                        {confirmText}
                    </Button>
                    <Button
                        variant={buttonProps?.cancel?.variant}
                        color={buttonProps?.cancel?.color}
                        onClick={onClose}
                        sx={{
                            color: 'common.white',
                            ...buttonProps?.cancel?.sx,
                            fontSize: '0.875rem',
                        }}
                    >
                        {cancelText}
                    </Button>
                </Stack>
            </Stack>
        </Dialog>
    )
}
