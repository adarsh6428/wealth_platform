import {
    ArrowCircleRight,
    Close,
    DownloadDoneOutlined,
    PersonOutlineOutlined,
    Sick,
} from '@mui/icons-material'
import { Box, Button, Drawer, Typography, useTheme } from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export interface IDrawerProps {
    modalBtnCaption?: string
}

export default function InsuranceFix2Display(props: IDrawerProps) {
    const { modalBtnCaption } = props
    const theme = useTheme()

    const [open, setOpen] = useState(false)
    const navigate = useNavigate()
    const { customerId } = useParams()

    const openDialog = () => {
        setOpen(true)
    }
    const closeDailog = () => {
        setOpen(false)
    }

    return (
        <>
            <Button
                variant="contained"
                sx={{ background: '#ED4D46' }}
                onClick={openDialog}
            >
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
                            style={{ backgroundColor: theme.palette.info.dark }}
                        >
                            <Box flexGrow={1}>
                                <DownloadDoneOutlined />
                                <br />
                                Indemnity
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRight
                                    onClick={() =>
                                        navigate(
                                            `/${customerId}/health-insurance/coverage`
                                        )
                                    }
                                />
                            </Box>
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={2}
                            borderRadius={3}
                            my={2}
                            style={{ backgroundColor: theme.palette.info.dark }}
                        >
                            <Box flexGrow={1}>
                                <Sick />
                                <br />
                                Critical Illness
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRight
                                    onClick={() =>
                                        navigate(
                                            `/${customerId}/health-insurance/coverage`
                                        )
                                    }
                                />
                            </Box>
                        </Box>
                        <Box
                            display="flex"
                            alignItems="center"
                            p={2}
                            borderRadius={3}
                            my={2}
                            style={{ backgroundColor: theme.palette.info.dark }}
                        >
                            <Box flexGrow={1}>
                                <PersonOutlineOutlined />
                                <br />
                                Personal Accident
                            </Box>
                            <Box flexShrink={1}>
                                <ArrowCircleRight
                                    onClick={() =>
                                        navigate(
                                            `/${customerId}/health-insurance/coverage`
                                        )
                                    }
                                />
                            </Box>
                        </Box>
                    </Box>
                </Typography>
            </Drawer>
        </>
    )
}
