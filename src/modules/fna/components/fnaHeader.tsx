import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import {
    Box,
    IconButton,
    Stack,
    styled,
    Typography,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { FnaKeyInfoMap } from 'src/providers'

export function FnaHeader() {
    const navigate = useNavigate()
    const { stepName } = useParams()
    const theme = useTheme()
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'))

    const fnaHeaderData = FnaKeyInfoMap[stepName ?? ''] ?? {
        id: 'fna',
        heading: 'Financial Need Analysis',
        key: 'fna',
        description: null,
    }
    return (
        <FnaHeaderStyled>
            <IconButton onClick={() => navigate(-1)}>
                <ArrowBackIcon />
            </IconButton>
            {stepName && (
                <Box
                    component="img"
                    src={`/assets/images/${stepName}.svg`}
                    alt="active Tab"
                />
            )}
            <Stack className="header-container">
                <Typography variant="h6" className="text-content">
                    FNA: {fnaHeaderData.title}
                </Typography>
                <Typography variant="caption">Rohan Vikram Sharma</Typography>
            </Stack>
        </FnaHeaderStyled>
    )
}

const FnaHeaderStyled = styled(Box)(({ theme }) => ({
    height: theme.spacing(6.25),
    position: 'sticky',
    top: 0,
    zIndex: 1,
    paddingRight: theme.spacing(5),
    backgroundColor: 'black',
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
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        textAlign: 'center',
    },
}))
