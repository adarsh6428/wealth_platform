import { Close } from '@mui/icons-material'
import { IconButton, Stack, Typography, styled } from '@mui/material'

interface DialogHeaderProps {
    title: string
    subtitle?: string
    onClose?: () => void
    icon?: React.ReactNode
}
export function DialogHeader({
    onClose,
    title,
    subtitle,
    icon,
}: DialogHeaderProps) {
    return (
        <StyledStack>
            <Stack>
                <Typography variant="h6">{title}</Typography>
                {subtitle && (
                    <Typography
                        variant="caption"
                        fontSize={11}
                        fontWeight={400}
                    >
                        {subtitle}
                    </Typography>
                )}
            </Stack>
            <IconButton onClick={onClose}>{icon ?? <Close />}</IconButton>
        </StyledStack>
    )
}
const StyledStack = styled(Stack)(({ theme }) => ({
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing(2),
    backgroundColor: theme.palette.common.black,
    height: 54,
    position: 'sticky',
    top: 0,
}))
