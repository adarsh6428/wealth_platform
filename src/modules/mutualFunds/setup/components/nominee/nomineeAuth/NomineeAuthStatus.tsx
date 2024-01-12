import { Check } from '@mui/icons-material'
import { Dialog, Fab, Typography } from '@mui/material'

interface INomineeAuthStatusProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    isCompleted: boolean
    onClose: () => void
}
export const NomineeAuthStatus = ({
    isCompleted,
    open,
    setOpen,
    onClose,
}: INomineeAuthStatusProps) => (
    <Dialog
        onClose={onClose}
        open={open}
        onClick={onClose}
        fullWidth
        PaperProps={{
            sx: {
                display: 'grid',
                p: 2,
                gap: 3,
                backgroundColor: isCompleted ? 'success.main' : 'primary.dark',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 4,
            },
        }}
    >
        <Fab
            sx={{
                height: 100,
                width: 100,
                alignSelf: 'center',
                justifySelf: 'center',
                backgroundColor: isCompleted
                    ? 'common.incomeLeft'
                    : 'warning.light',
            }}
        >
            <Check fontSize="small" />
        </Fab>
        <Typography textAlign="center" variant="h5" fontWeight={800}>
            Nominee authentication has been {!isCompleted && 'partially'}{' '}
            completed via BSE StAR.
            <br /> Thank You!
        </Typography>
    </Dialog>
)
