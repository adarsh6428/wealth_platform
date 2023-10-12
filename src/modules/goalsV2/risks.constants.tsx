import { Box, Typography } from '@mui/material'

export const Risks = [
    {
        label: (
            <Typography variant="body1">
                I <b>don’t want to lose any of my principal</b> under any
                circumstances <b>no matter how low my return is</b>.
            </Typography>
        ),
        value: 'LRLR',
        riskLevel: 'LOW RISK, LOW RETURNS',
        riskColor: '#00FF38',
        icon: <Box component="img" src="/assets/icons/water_lock.svg" />,
        style: {
            color: '#475569',
        },
    },
    {
        label: (
            <Typography variant="body1">
                While <b>I don’t want to risk my principal</b>, I{' '}
                <b>want more income than FDs</b> usually pay.
            </Typography>
        ),
        value: 'LRMR',
        riskLevel: 'LOW RISK, MEDIUM RETURNS',
        riskColor: '#FFF500',
        icon: <Box component="img" src="/assets/icons/psychiatry.svg" />,
        style: {
            color: '#000000',
        },
    },
    {
        label: (
            <Typography variant="body1">
                I need stable income and return on investments{' '}
                <b>much better than secure</b> return products,{' '}
                <b>even if it means marginal erosion of capital</b>.
            </Typography>
        ),
        value: 'MRMR',
        riskLevel: 'MEDIUM RISK, MEDIUM RETURNS',
        riskColor: '#FF8A00',
        icon: <Box component="img" src="/assets/icons/potted_plant.svg" />,
        style: {
            color: '#FFFF',
        },
    },
    {
        label: (
            <Typography variant="body1">
                I believe in the power of <b>compounding income</b> and the
                potential for gain from stocks and want a combination of the
                two, <b>even if that means periodic losses</b>.
            </Typography>
        ),
        value: 'HRHR',
        riskLevel: 'HIGH RISK, HIGH RETURNS',
        riskColor: '#ED4D46',
        icon: <Box component="img" src="/assets/icons/park.svg" />,
        style: {
            color: '#FFFF',
        },
    },
]
