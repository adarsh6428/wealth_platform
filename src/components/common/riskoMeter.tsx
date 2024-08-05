import { Box, Stack, Typography } from '@mui/material'

interface IRiskoMeterProps {
    mapScoreAngle: number
    riskProfileText?: string
}
export const Riskometer = ({
    mapScoreAngle,
    riskProfileText,
}: IRiskoMeterProps) => (
    <Stack direction="column" justifyContent="center" alignItems="center">
        <Stack position="relative">
            <Box
                width="100%"
                height="92px"
                component="img"
                alt="Score Meter"
                src="/assets/images/scoreMeterDial.svg"
                alt="scoreMeter"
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
                alt="Score needle"
                src="/assets/images/scoreNeedle.svg"
                alt="scoreNeedle"
            />
        </Stack>
        {riskProfileText && (
            <Typography textAlign="center" variant="body1" paddingTop={2}>
                {riskProfileText}.
            </Typography>
        )}
    </Stack>
)
