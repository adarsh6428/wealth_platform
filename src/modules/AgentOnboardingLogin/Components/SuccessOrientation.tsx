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
    borderRadius: theme.spacing(4),
    position: 'absolute',
    bottom: '15%',
    left: '50%',
    transform: 'translateX(-50%)',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1.5),
    maxWidth: '1200px',
    width: 'calc(100% - 40px)',
    [theme.breakpoints.up('md')]: {
        flexDirection: 'row',
        borderRadius: theme.spacing(8),
    },
    '& .text': {
        flex: 1,
        textAlign: 'center',
        fontWeight: 700,
        [theme.breakpoints.up('md')]: {
            textAlign: 'left',
            fontSize: theme.spacing(2.5),
        },
    },
    '& .green-btn': {
        background: '#5ecc76',
    },
}))
