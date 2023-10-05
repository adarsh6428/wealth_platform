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
            padding: '16px 0',
            display: 'flex',
            marginLeft: isDesktop ? 'calc(80% - 64px)' : '',
            // justifyContent: isDesktop ? 'flex-end' : 'center',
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
                marginBottom: isDesktop ? '' : '3.4em',
                borderRadius: isDesktop ? '0' : '',
            }}
        >
            Save AND PROCEED
        </Button>
    </Box>
)
