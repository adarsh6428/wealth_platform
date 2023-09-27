import { Box, Container, Stack, Typography, styled } from '@mui/material'
import { Activities, Calender, QuickLinks } from '.'

const SubHeader = () => (
    <SubHeaderStyled direction="row">
        <Box className="userName-container">
            <Box component="img" src="/public/assets/icons/thumbsUp.svg" />
            <Stack direction="column">
                <Typography
                    display="flex"
                    alignItems="center"
                    gap={1}
                    fontSize={12}
                    fontWeight={400}
                >
                    Hello, <Typography fontWeight={700}>user.name</Typography>{' '}
                </Typography>
                <Typography variant="h6">Going great!</Typography>
            </Stack>
        </Box>
        <Typography variant="h6" display="flex" gap={1} alignItems="center">
            06{' '}
            <Typography fontSize={11} fontWeight={400}>
                /12 Tasks Closed
            </Typography>
        </Typography>
    </SubHeaderStyled>
)

export function HomePage() {
    return (
        <Stack direction="column">
            <SubHeader />
            <Container
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexDirection: { xs: 'column', md: 'row-reverse' },
                    gap: 2,
                    overflowX: 'scroll',
                }}
            >
                <QuickLinks />
                <Stack direction="column">
                    <Calender />
                    <Activities />
                </Stack>
            </Container>
        </Stack>
    )
}

const SubHeaderStyled = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.success.dark,
    height: 65,
    position: 'sticky',
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(2),
    '.userName-container': {
        display: 'flex',
        gap: theme.spacing(1),
    },
}))
