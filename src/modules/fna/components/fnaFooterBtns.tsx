import {
    Box,
    Button,
    Stack,
    styled,
    Theme,
    useMediaQuery,
    useTheme,
} from '@mui/material'

export function FnaFooterBtns() {
    const theme = useTheme()
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'))
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    return (
        <FnaFooterBtnsStyles>
            <Box
                sx={{
                    // position: 'fixed',
                    // left: 0,
                    // right: 0,
                    // bottom: 45,
                    padding: '16px 0',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <Button
                    // href="/fna/EmergencyFund/fundDetails"
                    // onClick={onButtonClick}
                    variant="contained"
                    color="primary"
                    fullWidth={!isDesktop}
                    sx={{
                        marginLeft: '16px',
                        marginRight: '16px',
                    }}
                >
                    START ANALYSIS
                    {/* <Link to="/fundDetails">START ANALYSIS </Link> */}
                </Button>
            </Box>
        </FnaFooterBtnsStyles>
    )
}

const FnaFooterBtnsStyles = styled(Stack)(({ theme }) => ({
    paddingBottom: '50px',
}))
