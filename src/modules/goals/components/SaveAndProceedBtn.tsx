import { Box, Button } from '@mui/material'

interface SaveAndProceedBtnProps {
    isDesktop: boolean
    handleDialogToggle: () => void
}

export const SaveAndProceedBtn: React.FC<SaveAndProceedBtnProps> = ({
    isDesktop,
    handleDialogToggle,
}) => (
    <Box
        sx={{
            position: isDesktop ? '' : 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: isDesktop ? '' : '#000',
            padding: '16px 0',
            display: 'flex',
            justifyContent: isDesktop ? 'flex-end' : 'center',
            alignItems: 'center',
        }}
    >
        <Button
            variant="contained"
            color="primary"
            fullWidth={!isDesktop}
            onClick={handleDialogToggle}
            sx={{
                marginLeft: '16px',
                marginRight: '16px',
            }}
        >
            Save AND PROCEED
        </Button>
    </Box>
)
