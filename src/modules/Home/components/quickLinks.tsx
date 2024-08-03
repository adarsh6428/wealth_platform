import { Box, Stack, Typography, alpha, styled } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { IQuickLinks } from 'src/utilities'
import { QuickLinkDetailDialog } from '.'

interface IQuickLinkProps {
    quickLinks: IQuickLinks[]
}
export const QuickLinks = ({ quickLinks }: IQuickLinkProps) => {
    const { isDesktop } = useViewPort()
    const sum = quickLinks.reduce((acc, curr) => acc + Number(curr.count), 0)
    const [searchParam, setSearchParam] = useSearchParams()

    return (
        <QuickLinksStyled direction="column">
            <Box display="flex" gap={1}>
                <Box
                    component="img"
                    src="/assets/icons/cubes.svg"
                    sx={{
                        display: isDesktop ? 'none' : 'inherit',
                    }}
                    alt="cubes"
                />
                <Typography
                    variant="h5"
                    fontWeight={800}
                    sx={{ width: isDesktop ? 'max-content' : 'inherit' }}
                >
                    Quick Links ({sum})
                </Typography>
            </Box>
            <QuickLinkDetailDialog quickLink={quickLinks} />

            <Stack className="quickLinks" direction="row" gap={2} width="100%">
                {quickLinks.map((item) => (
                    <Stack
                        direction="column"
                        gap={1}
                        alignItems="center"
                        key={item.label}
                        justifyContent="center"
                        width={70}
                        justifySelf={isDesktop ? 'center' : 'flex-start'}
                    >
                        <Stack
                            bgcolor={
                                item.count === 0
                                    ? 'transparent'
                                    : 'background.paper'
                            }
                            height={isDesktop ? 70 : 70}
                            width={isDesktop ? 70 : 70}
                            border={
                                item.count === 0
                                    ? `1px solid ${alpha('#fff', 0.6)}`
                                    : 'none'
                            }
                            alignItems=" center"
                            justifyContent="center"
                            borderRadius="100%"
                            textAlign="center"
                            onClick={() => {
                                const params = new URLSearchParams(searchParam)
                                params.set('quickLink', item.label)
                                setSearchParam(params)
                            }}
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
                ))}
            </Stack>
        </QuickLinksStyled>
    )
}

const QuickLinksStyled = styled(Stack)(({ theme }) => ({
    padding: theme.spacing(2),
    gap: theme.spacing(2),
    paddingTop: theme.spacing(2),
    width: '100%',

    '.quickLinks': {
        overflow: 'scroll',
        '::-webkit-scrollbar': {
            display: 'none',
        },
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
        width: '100%',
        overflowX: 'auto',
        [theme.breakpoints.up('md')]: {
            gridTemplateColumns: '0.7fr 0.7fr 0.7fr',
            gridTemplateRows: '0.7fr 0.7fr',
            display: 'grid',
        },
    },
}))
