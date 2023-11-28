import { InsertDriveFile } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Divider,
    Stack,
    styled,
    Typography,
} from '@mui/material'
import { FC } from 'react'
import { useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { mapRange, useFNAContext } from 'src/providers'
import { FnaFormContainer } from '..'
import { FNABottomNavContainer } from '../BottomBottomsContainer'

export interface IFinancialAppetiteResultProps {
    result?: {
        totalScore: number
        finalScore: number
        categoryType: string
        equity: number
        fixIncome: number
    }
}
export const FinancialAppetiteResult: FC<IFinancialAppetiteResultProps> = ({
    result,
}) => {
    const { categoryType, finalScore, totalScore, equity, fixIncome } =
        result ?? {}

    const { getClientFna } = useFNAContext()
    const { customerId } = useParams()
    const mapScoreAngle = mapRange(totalScore ?? 0, 80, 370, 0, 180)
    const { isDesktop } = useViewPort()

    if (!result)
        return (
            <FnaFormContainer
                display="flex"
                flexDirection="column"
                flex={1}
                justifyContent="center"
                alignItems="center"
                pb={40}
            >
                <InsertDriveFile sx={{ fontSize: 300 }} />
                <Typography>Result will appear here</Typography>
            </FnaFormContainer>
        )

    return (
        <Stack height="92vh">
            <StyledResult className="hide-scrollbar">
                <Card className="score-card">
                    <Box display="flex" justifyContent="space-between">
                        <Stack direction="column">
                            <Typography variant="body2">
                                Financial Appetite
                            </Typography>
                            <Typography fontSize={18} fontWeight={800}>
                                Score
                            </Typography>
                        </Stack>
                        <Box display="flex" alignItems="center">
                            <Typography variant="h4" fontWeight={800}>
                                {finalScore}
                            </Typography>
                            <Typography variant="body2"> / 20</Typography>
                        </Box>
                    </Box>
                    <Divider />
                    <Stack
                        direction="column"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <Stack position="relative">
                            <Box
                                width="100%"
                                height="92px"
                                component="img"
                                src="/assets/images/scoreMeterDial.svg"
                            />
                            <Box
                                sx={{
                                    position: 'absolute',
                                    left: '50%',
                                    bottom: 0,
                                    transformOrigin: '0% 100%',

                                    transform: `rotate(${
                                        mapScoreAngle - 90
                                    }deg) translate(-50%, 0%)`,
                                    transition: 'transform 0.5s ease-in-out',
                                }}
                                zIndex={10}
                                height={92}
                                component="img"
                                src="/assets/images/scoreNeedle.svg"
                            />
                        </Stack>
                        <Typography
                            textAlign="center"
                            variant="body1"
                            paddingTop={2}
                        >
                            {`Your risk profile is ${categoryType}.`}
                        </Typography>
                    </Stack>
                </Card>
                <Card className="score-card">
                    <Stack direction="column">
                        <Typography
                            fontSize={18}
                            fontWeight={800}
                            paddingBottom={2}
                        >
                            Strategic Allocation
                        </Typography>
                        <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            paddingBottom={1}
                        >
                            <Typography variant="body2">Equity</Typography>
                            <Typography variant="overline">{`${equity}%`}</Typography>
                        </Box>
                        <Divider />
                        <Box
                            display="flex"
                            justifyContent="space-between"
                            paddingTop={1}
                            alignItems="center"
                        >
                            <Typography variant="body2">
                                Fixed Income
                            </Typography>
                            <Typography variant="overline">{`${fixIncome}%`}</Typography>
                        </Box>
                    </Stack>
                </Card>
            </StyledResult>
            {!isDesktop && (
                <FNABottomNavContainer>
                    <Button
                        onClick={() => getClientFna.refetch()}
                        href={`/${customerId}/fna`}
                        variant="text"
                        color="secondary"
                        sx={{ gridColumnStart: 2 }}
                    >
                        BACK HOME
                    </Button>
                    <Button
                        href={`/${customerId}/goals`}
                        variant="text"
                        color="secondary"
                        sx={{ justifySelf: 'flex-end' }}
                    >
                        GOALS
                    </Button>
                </FNABottomNavContainer>
            )}
        </Stack>
    )
}

const CustomButtonContainer = styled(Stack)(({ theme }) => ({
    // position: 'relative',
    // bottom: '-8%',
    textDecoration: 'underline',
    // borderBottom: '1px solid',
    justifyContent: 'center',
    margin: 'auto',
}))

const StyledResult = styled(Box)(({ theme }) => ({
    height: 'calc(100vh - 50px)',
    overflowY: 'auto',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
        borderLeft: `1px solid ${theme.palette.divider}`,
    },
    '.score-card': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1),
        padding: theme.spacing(3),
        borderRadius: theme.spacing(3),
    },
}))
