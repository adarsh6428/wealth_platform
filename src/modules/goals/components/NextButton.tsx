import { Box, Button } from '@mui/material'
import React from 'react'

interface NextButtonProps {
    isDesktop: boolean
    onButtonClick: (event: React.FormEvent) => void
}
const NextButton: React.FC<NextButtonProps> = ({
    isDesktop,
    onButtonClick,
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
            onClick={onButtonClick}
            variant="contained"
            color="primary"
            fullWidth={!isDesktop}
            sx={{
                marginLeft: '24px',
                marginRight: '24px',
                borderRadius: isDesktop ? '0' : '',
            }}
        >
            Next
        </Button>
    </Box>
)
export default NextButton
