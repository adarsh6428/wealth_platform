import {
    Box,
    Button,
    Grid,
    Stack,
    Typography,
    alpha,
    styled,
} from '@mui/material'
import { useAgentManagerAction } from '../hooks'

export const AgentManagerQuickLinks = () => {
    const { quickLinks } = useAgentManagerAction()
    const sum = quickLinks?.reduce((acc, curr) => acc + Number(curr.count), 0)

    return (
        <QuickLinksStyled direction="column">
            <Box display="flex" gap={1}>
                {/* <Box component="img" src="/assets/icons/cubes.svg" /> */}
                <Typography variant="h5" fontWeight={800}>
                    Quick Links ({sum})
                </Typography>
            </Box>

            <Grid
                container
                className="quickLinks"
                bgcolor="background.paper"
                direction="row"
                width="100%"
                sx={{ borderRadius: '12px', p: 2 }}
                rowGap={2}
            >
                {quickLinks.map((item) => (
                    <Grid item xs={4} key={item.label}>
                        <Stack
                            direction="column"
                            alignItems="center"
                            justifyContent="center"
                            gap={1}
                        >
                            <Stack
                                component={Button}
                                href={
                                    // item.count === 0
                                    //     ? undefined
                                    //     : item.redirectTo
                                    item.redirectTo
                                }
                                bgcolor="#0A5F75"
                                sx={{
                                    opacity: item.count === 0 ? '0.5' : '1',
                                }}
                                height={70}
                                width={70}
                                // border={
                                //     item.count === 0
                                //         ? `1px solid ${alpha('#fff', 0.6)}`
                                //         : 'none'
                                // }
                                alignItems=" center"
                                justifyContent="center"
                                borderRadius="100%"
                                textAlign="center"
                                onClick={() => {}}
                            >
                                <Typography
                                    color={
                                        item.count === 0
                                            ? alpha('#fff', 0.6)
                                            : 'common.white'
                                    }
                                    variant="h6"
                                >
                                    {item.count}
                                </Typography>
                            </Stack>
                            <Typography
                                textAlign="center"
                                variant="body2"
                                fontSize={11}
                                color={
                                    item.count === 0
                                        ? alpha('#fff', 0.6)
                                        : 'common.white'
                                }
                            >
                                {item.label}
                            </Typography>
                        </Stack>
                    </Grid>
                ))}
            </Grid>
        </QuickLinksStyled>
    )
}

const QuickLinksStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    height: '100%',

    '.quickLinks': {
        overflow: 'scroll',
        '::-webkit-scrollbar': {
            display: 'none',
        },
        '-ms-overflow-style': 'none',
        'scrollbar-width': 'none',
        width: '100%',
        overflowX: 'auto',
    },
}))
