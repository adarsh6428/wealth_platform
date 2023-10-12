import { Box, Button, Card, Stack, styled, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { FnaKeyInfoMap } from 'src/providers'
import { FnaFormContainer } from '.'

interface IProps {
    setShowFnaIntro: React.Dispatch<React.SetStateAction<boolean>>
}
export function FnaIntro({ setShowFnaIntro }: IProps) {
    const { isDesktop } = useViewPort()
    const { stepName } = useParams()
    const matchingStep = FnaKeyInfoMap[stepName ?? '']

    return (
        <Stack direction="row">
            <FnaIntroStyled>
                <Box
                    alignSelf="center"
                    height={71}
                    component="img"
                    border={0}
                    src={`/assets/images/${matchingStep?.key}.svg`}
                />
                <Card className="card">
                    {matchingStep?.heading}
                    {matchingStep?.description}
                </Card>
                <Stack className="analysis-btn" gap={2}>
                    <Typography variant="h5" fontWeight={800}>
                        Let&apos;s check your readiness in few easy steps!
                    </Typography>
                    <Button
                        onClick={() => setShowFnaIntro(false)}
                        fullWidth={!isDesktop}
                        variant="contained"
                        color="info"
                    >
                        START ANALYSIS
                    </Button>
                </Stack>
            </FnaIntroStyled>
            {isDesktop && <Stack flex={1} />}
        </Stack>
    )
}

const FnaIntroStyled = styled(FnaFormContainer)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    padding: theme.spacing(2),
    paddingTop: theme.spacing(5),
    gap: theme.spacing(6),
    height: '100%',
    justifyContent: 'space-between',
    overflowY: 'scroll',
    [theme.breakpoints.up('md')]: {
        justifyContent: 'flex-start',
    },

    '.card': {
        display: 'flex',
        flexDirection: 'column',
        padding: theme.spacing(2),
        paddingBottom: theme.spacing(2),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: theme.spacing(3),
        gap: theme.spacing(2),
    },
    '.analysis-btn': {
        position: 'fixed',
        bottom: '3%',
        paddingRight: 'inherit',
    },
}))
