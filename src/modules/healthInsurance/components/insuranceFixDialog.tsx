import { ArrowCircleRight, ArrowCircleRightOutlined } from '@mui/icons-material'
import { Box, Button, Drawer, Typography } from '@mui/material'
import { useState } from 'react'

export interface INormalDialogProps {
    modalBtnCaption?: string
}

export function InsuranceFixDialog(props: INormalDialogProps) {
    const { modalBtnCaption } = props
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
                        borderBottomLeftRadius: 'unset',
                        borderBottomRightRadius: 'unset',
                    },
                }}
            >
                <Typography component="div" borderRadius={5} className="test">
                    <Box p={4}>
                        <Box fontSize={26} fontWeight="fontWeightBold" mb={2}>
                            Choose Health Coverage To Fix...
                        </Box>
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
                            <Box flexGrow={1}>
                                <Box>Indemnity</Box>
                                <Box>Gap: 11.8L</Box>
                            </Box>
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
                            <Box flexGrow={1}>
                                <Box>Indemnity</Box>
                                <Box>Gap: 11.8L</Box>
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRight />
                            </Box>
                        </Box>
                        <Box
                            width="100%"
                            p={1}
                            style={{ backgroundColor: '#268653' }}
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
                            <Box flexGrow={1}>
                                <Box>Personal Accident</Box>
                                <Box>Gap: 11.8L</Box>
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRightOutlined />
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
                </Typography>
            </Drawer>
        </>
    )
}
