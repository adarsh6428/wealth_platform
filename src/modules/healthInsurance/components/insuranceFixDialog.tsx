import {
    ArrowCircleRight,
    ArrowCircleRightOutlined,
    Close,
} from '@mui/icons-material'
import {
    Box,
    Button,
    CircularProgress,
    Drawer,
    Stack,
    useTheme,
} from '@mui/material'
import { useState } from 'react'

export interface INormalDialogProps {
    modalBtnCaption?: string
}

// TODO: File To be deleted

export function InsuranceFixDialog(props: INormalDialogProps) {
    const { modalBtnCaption } = props
    const theme = useTheme()
    const [open, setOpen] = useState(false)
    const openDialog = () => {
        setOpen(true)
    }
    const closeDailog = () => {
        setOpen(false)
    }
    return (
        <>
            <Button variant="contained" onClick={openDialog}>
                {modalBtnCaption || 'Open'}
            </Button>
            <Drawer
                open={open}
                onClose={closeDailog}
                anchor="bottom"
                PaperProps={{
                    style: {
                        borderRadius: '20px',
                        margin: '20px',
                    },
                }}
            >
                <Box borderRadius={2} className="test">
                    <Box p={2}>
                        <Stack
                            flexDirection="row"
                            alignItems="center"
                            gap={2}
                            mb={2}
                        >
                            <Box
                                fontSize={20}
                                fontWeight="fontWeightBold"
                                mb={2}
                            >
                                Choose Health Coverage To Fix...
                            </Box>
                            <Box flexShrink={1}>
                                <Close onClick={closeDailog} />
                            </Box>
                        </Stack>
                        <Box
                            width="100%"
                            p={1}
                            style={{ backgroundColor: '#ED4D46' }}
                            fontSize={14}
                            borderRadius={2}
                        >
                            INADEQUATE COVERAGES
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={1}
                            mt={1}
                            borderBottom={1}
                            pb={2}
                        >
                            <Stack
                                sx={{
                                    flexDirection: 'row',
                                    gap: 2,
                                }}
                                flexGrow={1}
                            >
                                <Box position="relative" display="inline-flex">
                                    <CircularProgress
                                        variant="determinate"
                                        value={100}
                                        sx={{
                                            color: theme.palette.common.white,
                                            position: 'absolute',
                                            left: 0,
                                        }}
                                        thickness={8}
                                        size={60}
                                    />
                                    <CircularProgress
                                        thickness={8}
                                        size={60}
                                        variant="determinate"
                                        sx={{
                                            color: '#ED4D46',
                                        }}
                                        value={8}
                                    />
                                </Box>
                                <Stack>
                                    <Box>Indemnity</Box>
                                    <Box>Gap: 11.8L</Box>
                                </Stack>
                            </Stack>
                            <Box flexShrink={1}>
                                <ArrowCircleRight />
                            </Box>
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={1}
                            mt={1}
                            pb={2}
                        >
                            <Stack
                                sx={{
                                    flexDirection: 'row',
                                    gap: 2,
                                }}
                                flexGrow={1}
                            >
                                <Box position="relative" display="inline-flex">
                                    <CircularProgress
                                        variant="determinate"
                                        value={100}
                                        sx={{
                                            color: theme.palette.common.white,
                                            position: 'absolute',
                                            left: 0,
                                        }}
                                        thickness={8}
                                        size={60}
                                    />
                                    <CircularProgress
                                        thickness={8}
                                        size={60}
                                        variant="determinate"
                                        sx={{
                                            color: '#ED4D46',
                                        }}
                                        value={8}
                                    />
                                </Box>
                                <Stack>
                                    <Box>Critical Illness</Box>
                                    <Box>Gap: 11.8L</Box>
                                </Stack>
                            </Stack>
                            <Box flexShrink={1}>
                                <ArrowCircleRight />
                            </Box>
                        </Box>
                        <Box
                            width="100%"
                            p={1}
                            style={{
                                backgroundColor: theme.palette.common.greenWarm,
                            }}
                            fontSize={14}
                            borderRadius={2}
                        >
                            ADEQUATE COVERAGES
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={1}
                            my={1}
                            pb={2}
                            borderBottom={1}
                        >
                            <Stack
                                sx={{
                                    flexDirection: 'row',
                                    gap: 2,
                                }}
                                flexGrow={1}
                            >
                                <Box position="relative" display="inline-flex">
                                    <CircularProgress
                                        variant="determinate"
                                        value={100}
                                        sx={{
                                            color: theme.palette.common.white,
                                            position: 'absolute',
                                            left: 0,
                                        }}
                                        thickness={8}
                                        size={60}
                                    />
                                    <CircularProgress
                                        thickness={8}
                                        size={60}
                                        variant="determinate"
                                        sx={{
                                            color: theme.palette.common
                                                .greenWarm,
                                        }}
                                        value={100}
                                    />
                                </Box>
                                <Stack>
                                    <Box>Adequate Coverages</Box>
                                    <Box>Gap: 0</Box>
                                </Stack>
                            </Stack>
                            <Box flexShrink={1}>
                                <ArrowCircleRight />
                            </Box>
                        </Box>
                        <Box display="flex" alignItems="center" p={1} mt={1}>
                            <Box flexShrink={1}>
                                <ArrowCircleRightOutlined />
                            </Box>
                            <Box flexGrow={1} pl={2}>
                                <Box>
                                    Roahn needs to increase total health cover
                                    by 12,75,000 /-
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Drawer>
        </>
    )
}
