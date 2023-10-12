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
        title: 'Financial Need Analysis',
        key: 'fna',
        description: null,
    }
    return (
        <FnaHeaderStyled>
            <IconButton onClick={() => navigate(-1)} className="grey-color">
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
                    {fnaHeaderData.key !== 'fna' ? 'FNA:' : ''}{' '}
                    {fnaHeaderData.title}
                </Typography>
                <Typography
                    variant="caption"
                    className="light-grey-color sub-heading"
                >
                    Rohan Vikram Sharma
                </Typography>
            </Stack>
        </FnaHeaderStyled>
    )
}

const FnaHeaderStyled = styled(Box)(({ theme }) => ({
    height: theme.spacing(7),
    position: 'sticky',
    top: 0,
    zIndex: 1,
    paddingRight: theme.spacing(5),
    paddingLeft: theme.spacing(2),
    paddingTop: '3px',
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
    '.grey-color': {
        color: theme.palette.grey[300],
    },
    '.light-grey-color': {
        color: theme.palette.common.lightgrey,
    },
    '.header-container': {
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        textAlign: 'center',
    },
    '.text-content': {
        fontSize: theme.spacing(2),
        fontWeight: '500',
        letterSpacing: '0em',
    },
    '.sub-heading': {
        lineHeight: 1.35,
    },
}))
