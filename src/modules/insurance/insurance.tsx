import { Box, IconButton, Stack, Typography, styled } from '@mui/material'
import { RadioButtons } from 'src/components'
import { ArrowBack } from '@mui/icons-material'
import { MoreDetails } from './moreDetails'

const InsuranceHeader = () => (
    <HeaderStyled>
        <Box className="icon-container">
            <IconButton>
                <ArrowBack />
            </IconButton>
            <Box component="img" src="/assets/images/LifeInsurance_icon.svg" />
        </Box>
        <Stack className="userInfo-container">
            <Typography variant="h6">Life Insurance</Typography>
            <Typography className="userInfo">
                Rohan Sharma - 22F - Non Smoking - 20L
            </Typography>
        </Stack>
    </HeaderStyled>
)

export function InsuraceWrapper() {
    return (
        <InsuraceWrapperStyled>
            <InsuranceHeader />
            <MoreDetails />
        </InsuraceWrapperStyled>
    )
}
const InsuraceWrapperStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
}))

const HeaderStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    // justifyContent: 'space-between',
    backgroundColor: theme.palette.common.black,
    gap: theme.spacing(2),
    padding: theme.spacing(1),
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(1),
    },
    '.userInfo-container': {
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'center',
        '.userInfo': {
            fontSize: 11,
            fontWeight: 400,
        },
    },
}))
