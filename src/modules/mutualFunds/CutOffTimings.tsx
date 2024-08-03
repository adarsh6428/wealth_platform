import { KeyboardArrowDown } from '@mui/icons-material'
import {
    Card,
    Collapse,
    Divider,
    IconButton,
    Stack,
    StackProps,
    Typography,
} from '@mui/material'
import { Fragment, useState } from 'react'

const Header = ['', 'Purchase', 'Redemption']
const Data = [
    {
        id: 'liquid',
        type: 'Liquid / Overnight',
        purchase: '1:30 PM',
        redemption: '3:00 PM',
    },
    {
        id: 'other',
        type: 'Other',
        purchase: '3:00 PM',
        redemption: '3:00 PM',
    },
]
const typeId = 'other'

export const CutOffTimings = ({ sx, ...rest }: StackProps) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const handleToggleExpand = () => {
        setIsExpanded((prev) => !prev)
    }
    return (
        <Stack sx={{ mt: 'auto', ...sx }} {...rest}>
            <Stack
                mt={4}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                onClick={handleToggleExpand}
            >
                <Typography variant="body1" fontWeight={800}>
                    Mutual Fund Cut Off Timings
                </Typography>
                <IconButton aria-label="keyBoardArrow">
                    <KeyboardArrowDown
                        sx={{
                            color: 'info.light',
                            transform: isExpanded ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.2s ease-in-out',
                        }}
                    />
                </IconButton>
            </Stack>
            <Collapse in={isExpanded}>
                <Card
                    sx={{
                        display: 'grid',
                        gap: 1,
                        p: 1,
                        borderRadius: 2.5,
                    }}
                >
                    {Header.map((item) => (
                        <Typography
                            key={item}
                            variant="caption"
                            sx={{ opacity: 0.7 }}
                        >
                            {item}
                        </Typography>
                    ))}
                    {Data.map((item) => {
                        const styles = {
                            opacity: item.id === typeId ? 1 : 0.7,
                            fontWeight: item.id === typeId ? 800 : 400,
                        }
                        return (
                            <Fragment key={item.type}>
                                <Divider
                                    sx={{
                                        gridColumnStart: 1,
                                        gridColumnEnd: 4,
                                    }}
                                />
                                <Typography variant="body2" sx={styles}>
                                    {item.type}
                                </Typography>
                                <Typography variant="body2" sx={styles}>
                                    {item.purchase}
                                </Typography>
                                <Typography variant="body2" sx={styles}>
                                    {item.redemption}
                                </Typography>
                            </Fragment>
                        )
                    })}
                </Card>
            </Collapse>
        </Stack>
    )
}
