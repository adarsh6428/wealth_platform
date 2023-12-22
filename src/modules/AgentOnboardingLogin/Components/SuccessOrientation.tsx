import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { Button, IconButton, Stack, Typography, styled } from '@mui/material'

export const SuccessOrientation = () => (
    <SuccessOrientationStyles>
        <IconButton>
            <CheckCircleIcon />
        </IconButton>
        <Typography className="text">
            👋 Congratulations Rohan, you have completed the orientation too!
        </Typography>
        <Button className="green-btn">Access Full App</Button>
    </SuccessOrientationStyles>
)

const SuccessOrientationStyles = styled(Stack)(({ theme }) => ({
    background: '#268653',
    borderRadius: theme.spacing(8),
    position: 'absolute',
    bottom: '15%',
    left: '50%',
    transform: 'translateX(-50%)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1.5),
    maxWidth: '1200px',
    width: '100%',
    '& .text': {
        flex: 1,
        fontSize: theme.spacing(2.5),
        fontWeight: 700,
    },
    '& .green-btn': {
        background: '#5ecc76',
    },
}))
