import { Stack } from '@mui/material'
import { Star } from './Star'

export const BeltStars = ({ color }: { color: string }) => (
    <Stack width={72} direction="row" flexWrap="wrap">
        <Star
            width={32}
            height={32}
            color={color}
            opacity={0.2}
            style={{ transform: 'rotate(112deg)' }}
        />
        <Star
            color={color}
            opacity={0.92}
            style={{ transform: 'rotate(-22deg)' }}
        />
        <Star
            width={32}
            height={32}
            color={color}
            opacity={0.8}
            style={{ transform: 'rotate(157deg)' }}
        />
        <Star
            width={32}
            height={32}
            color={color}
            opacity={0.92}
            style={{ transform: 'rotate(-63deg)' }}
        />
        <Star
            width={32}
            height={32}
            color={color}
            opacity={0.2}
            style={{ transform: 'rotate(114deg)' }}
        />
    </Stack>
)
