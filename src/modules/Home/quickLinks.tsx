import { Box, Typography, alpha, styled, Stack } from '@mui/material'
import { quickLinks } from './dummyData'

export const QuickLinks = () => {
    let sum = 0

    for (let i = 0; i < quickLinks.length; i += 1) {
        sum += parseInt(quickLinks[i].value, 10)
    }
    return (
        <QuickLinksStyled direction="column">
            <Box display="flex" gap={1}>
                <Box component="img" src="/public/assets/icons/cubes.svg" />
                <Typography variant="h5" fontWeight={800}>
                    Quick Links ({sum})
                </Typography>
            </Box>

            <Box className="quickLinks" display="flex" gap={4} width="100%">
                {quickLinks.map((item) => (
                    <Box key={item.label} className="quicklinks-container">
                        <Box
                            className="quantity"
                            bgcolor={
                                item.value === '00'
                                    ? 'transparent'
                                    : 'primary.main'
                            }
                            border={
                                item.value === '00'
                                    ? `1px solid ${alpha('#fff', 0.6)}`
                                    : 'none'
                            }
                        >
                            <Typography
                                color={
                                    item.value === '00'
                                        ? alpha('#fff', 0.6)
                                        : 'common.white'
                                }
                            >
                                {item.value}
                            </Typography>
                        </Box>
                        <Typography
                            textAlign="center"
                            fontSize={11}
                            color={
                                item.value === '00'
                                    ? alpha('#fff', 0.6)
                                    : 'common.white'
                            }
                            fontWeight={400}
                        >
                            {item.label}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </QuickLinksStyled>
    )
}

const QuickLinksStyled = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    paddingTop: theme.spacing(2),

    '.quickLinks': {
        overflow: 'scroll',
        '::-webkit-scrollbar': {
            display: 'none',
        },
        '-ms-overflow-style': 'none',
        'scrollbar-width': 'none',
        width: '100%',
        overflowX: 'auto',
        [theme.breakpoints.up('md')]: {
            gridTemplateColumns: '0.7fr 0.7fr 0.7fr',
            gridTemplateRows: '0.7fr 0.7fr',
            display: 'grid',
        },

        '.quicklinks-container': {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            '.quantity': {
                display: 'flex',
                height: 65,
                width: 65,
                borderRadius: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
            },
        },
    },
}))
