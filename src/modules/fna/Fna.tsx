import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    Chip,
    Container,
    styled,
    Typography,
} from '@mui/material'
import { clsx } from 'clsx'
import { FC, PropsWithChildren } from 'react'
import { Outlet, useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { FnaSteps, useFNAContext } from 'src/providers'
import { FnaHeader } from '.'

interface Props {}

export const Fna: FC<PropsWithChildren<Props>> = () => {
    const { isDesktop } = useViewPort()
    const { customerId, stepName } = useParams()
    const { fnaScore, fnaCompletionPercentage, fnaIdMap } = useFNAContext()

    return (
        <>
            <FnaHeader />
            <Container
                disableGutters
                sx={(theme) => ({
                    display: 'flex',
                    flexDirection: 'column',
                    [theme.breakpoints.up('md')]: {
                        display: 'grid',
                        gridTemplateColumns: '1fr 2fr',
                    },
                })}
            >
                {(isDesktop || !stepName) && (
                    <StyledFnaContainer>
                        <Box className="score-card-container complete">
                            <Card
                                className={clsx('score-card', {
                                    'not-started': !fnaScore,
                                    complete: fnaScore > 0,
                                })}
                            >
                                <Typography fontWeight="bold" variant="body2">
                                    Overall FNA Score{' '}
                                </Typography>
                                <Typography variant="body1">
                                    <Typography component="span" variant="h4">
                                        {fnaScore}
                                    </Typography>
                                    &nbsp;/&nbsp;100
                                </Typography>
                            </Card>

                            <Card
                                className={clsx('score-card', {
                                    'not-started':
                                        fnaCompletionPercentage === 0,
                                    'in-progress':
                                        fnaCompletionPercentage > 0 &&
                                        fnaCompletionPercentage < 100,
                                    'fna-complete':
                                        fnaCompletionPercentage === 100,
                                })}
                            >
                                <Typography fontWeight="bold" variant="body2">
                                    FNA Completion
                                </Typography>
                                <Typography variant="h4">
                                    {fnaCompletionPercentage}%
                                </Typography>
                            </Card>
                        </Box>
                        <Box className="step-container">
                            {FnaSteps?.map((step) => {
                                const fnaDetail = fnaIdMap?.[step.id] ?? {
                                    score: 0,
                                }
                                return (
                                    <Card key={step.key} className="step-card">
                                        <CardActionArea href={step.key}>
                                            <CardContent className="step-content">
                                                <Box
                                                    component="img"
                                                    src={`/assets/images/${step.key}.svg`}
                                                />
                                                <Box>
                                                    <Chip
                                                        size="small"
                                                        className={clsx(
                                                            'score-chip',
                                                            {
                                                                'not-pending':
                                                                    fnaDetail.score >
                                                                        0 ||
                                                                    !!fnaDetail.fnaId,
                                                            }
                                                        )}
                                                        label={
                                                            fnaDetail.score >
                                                                0 ||
                                                            !!fnaDetail.fnaId
                                                                ? `${fnaDetail.score} / 20`
                                                                : 'pending'
                                                        }
                                                    />

                                                    <Typography
                                                        variant="h4"
                                                        className="card-heading"
                                                    >
                                                        {step.title}
                                                    </Typography>
                                                </Box>
                                                <Box className="threeDot">
                                                    {/* <MoreVertIcon /> */}
                                                </Box>
                                            </CardContent>
                                        </CardActionArea>
                                    </Card>
                                )
                            })}
                        </Box>
                    </StyledFnaContainer>
                )}
                <Outlet />
            </Container>
        </>
    )
}

const StyledFnaContainer = styled(Box)(({ theme }) => ({
    height: 'calc(100vh - 50px)',
    overflowY: 'auto',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    '.score-card-container': {
        display: 'flex',
        flexDirection: 'row',
        gap: theme.spacing(2),

        '.score-card': {
            flex: 1,
            padding: theme.spacing(2),
            borderRadius: theme.spacing(2.25),
            '&.not-started': {
                backgroundColor: theme.palette.grey['700'],
            },
            '&.in-progress': {
                backgroundColor: theme.palette.warning.main,
                color: theme.palette.warning.contrastText,
            },
            '&.complete': {
                backgroundColor: theme.palette.success.main,
                color: theme.palette.common.white,
            },
            '&.fna-complete': {
                backgroundColor: '#00BF4D',
                color: theme.palette.common.white,
            },
        },
    },
    '.step-container': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        '.step-card': {
            borderRadius: theme.spacing(2.25),
            '.step-content': {
                display: 'flex',
                flexDirection: 'row',
                gap: theme.spacing(2),
                justifyContent: 'space-around',
                img: {
                    height: theme.spacing(6),
                    objectFit: 'contain',
                },

                '>div': {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: theme.spacing(1),
                    '.score-chip': {
                        textTransform: 'uppercase',
                        borderRadius: '0.38rem',
                        fontSize: '0.70rem',
                        fontWeight: '600',
                        letterSpacing: '0.02rem !important',
                        width: 'max-content',
                        backgroundColor: theme.palette.grey['700'],
                        color: theme.palette.grey['100'],
                        '&.not-pending': {
                            backgroundColor: theme.palette.primary.light,
                        },
                    },
                    '.MuiChip-label': {
                        paddingLeft: '0.8rem',
                        paddingRight: '0.8rem',
                    },
                },
                '.card-heading': {
                    fontSize: '1rem',
                },
                '.threeDot': {
                    height: '1rem',
                    color: theme.palette.common.lightgrey,
                },
            },
        },
    },
}))
