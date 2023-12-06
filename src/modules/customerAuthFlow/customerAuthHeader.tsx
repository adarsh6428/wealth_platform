import {
    Box,
    Stack,
    styled,
    Typography,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'

export const CustomerAuthHeader = () => {
    const navigate = useNavigate()
    const theme = useTheme()
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'))
    return (
        <CustomerAuthHeaderStyled>
            <Box component="img" src="/assets/images/logo.svg" height="52px" />
            <Stack className="header-container">
                <Typography variant="h6" className="text-content">
                    Customer Authorisation
                </Typography>
                <Typography
                    variant="caption"
                    className="light-grey-color sub-heading"
                >
                    Powered by Wealth-Right
                </Typography>
            </Stack>
        </CustomerAuthHeaderStyled>
    )
}

const CustomerAuthHeaderStyled = styled(Box)(({ theme }) => ({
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
    // alignItems: 'center',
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
        // alignItems: 'center',
        // textAlign: 'center',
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
