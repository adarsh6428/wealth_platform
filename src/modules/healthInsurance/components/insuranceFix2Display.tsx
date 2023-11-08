import {
    ArrowCircleRight,
    Close,
    DownloadDoneOutlined,
    PersonOutlineOutlined,
    Sick,
} from '@mui/icons-material'
import { Box, Button, Drawer, Typography } from '@mui/material'
import { useState } from 'react'

export interface IDrawerProps {
    modalBtnCaption?: string
}

export default function InsuranceFix2Display(props: IDrawerProps) {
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
                <Typography component="div">
                    <Box p={4}>
                        <Box display="flex" alignItems="center" mb={2}>
                            <Box
                                flexGrow={1}
                                fontSize={26}
                                fontWeight="fontWeightBold"
                                mb={2}
                            >
                                Choose Health Insurance Coverage
                            </Box>
                            <Box flexShrink={1}>
                                <Close onClick={closeDailog} />
                            </Box>
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={2}
                            borderRadius={3}
                            style={{ backgroundColor: '#009CC5' }}
                        >
                            <Box flexGrow={1}>
                                <DownloadDoneOutlined />
                                <br />
                                Indermnity
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRight />
                            </Box>
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={2}
                            borderRadius={3}
                            my={2}
                            style={{ backgroundColor: '#009CC5' }}
                        >
                            <Box flexGrow={1}>
                                <Sick />
                                <br />
                                Critical Illness
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRight />
                            </Box>
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={2}
                            borderRadius={3}
                            my={2}
                            style={{ backgroundColor: '#009CC5' }}
                        >
                            <Box flexGrow={1}>
                                <PersonOutlineOutlined />
                                <br />
                                Personal Accident
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRight />
                            </Box>
                        </Box>
                    </Box>
                </Typography>
            </Drawer>
        </>
    )
}
