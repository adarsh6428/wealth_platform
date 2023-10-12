import { Delete } from '@mui/icons-material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import {
    Box,
    Container,
    IconButton,
    Stack,
    styled,
    Typography,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'

export function GoalsHeader() {
    const { isDesktop } = useViewPort()
    const navigate = useNavigate()
    const { stepName } = useParams()

    return (
        <StyledHeader>
            <Container>
                <IconButton onClick={() => navigate(-1)}>
                    <ArrowBackIcon />
                </IconButton>
                {isDesktop && (
                    <Typography variant="h6" className="text-content">
                        |
                    </Typography>
                )}
                {stepName && (
                    <Box
                        component="img"
                        src={`/assets/images/${stepName}.svg`}
                        alt="active Tab"
                    />
                )}
                <Stack className="header-container">
                    <Typography variant="h6" className="text-content">
                        Goals Planning
                    </Typography>
                    {isDesktop && (
                        <Typography variant="h6" className="text-content">
                            {'>'}
                        </Typography>
                    )}

                    <Typography variant={isDesktop ? 'h6' : 'caption'}>
                        Rohan Vikram Sharma
                    </Typography>
                </Stack>
            </Container>
        </StyledHeader>
    )
}
const StyledHeader = styled(Box)(({ theme }) => ({
    backgroundColor: 'black',
    position: 'sticky',
    top: 0,
    zIndex: 1,

    '>div': {
        height: theme.spacing(6.25),
        paddingRight: theme.spacing(5),
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(2),
        img: {
            width: theme.spacing(4),
            aspectRatio: '1/1',
            objectFit: 'contain',
        },
        '.header-container': {
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'space-around',
            alignItems: 'center',
            textAlign: 'center',
            [theme.breakpoints.up('md')]: {
                textAlign: 'left',
                alignItems: 'center',
                justifyContent: 'flex-start',
                flexDirection: 'row',
                gap: theme.spacing(2),
            },
        },
    },
}))
