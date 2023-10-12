import { FormControlLabel, Radio, Stack, Typography } from '@mui/material'

interface IRiskComponentProps {
    label: React.ReactNode
    value: string
    riskLevel: string
    riskColor: string
    icon: JSX.Element
    style: {
        color: string
    }
    checked?: boolean
    onChange?: () => void
}

export const RiskComponent = ({
    label,
    value,
    riskLevel,
    riskColor,
    icon,
    style,
    checked,
    onChange,
}: IRiskComponentProps) => (
    <Stack>
        {checked !== undefined ? (
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <FormControlLabel
                    value={value}
                    control={<Radio />}
                    label={label}
                    checked={checked}
                    onChange={onChange}
                />
            </Stack>
        ) : (
            label
        )}
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            ml={checked === undefined ? 0 : 4}
            mt={1.5}
        >
            <Typography
                variant="body1"
                sx={{
                    backgroundColor: riskColor,
                    display: 'inline-block',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    color: style ? style.color : 'inherit',
                    fontSize: '12px',
                    fontWeight: 700,
                }}
            >
                {riskLevel}
            </Typography>

            {icon}
        </Stack>
    </Stack>
)
