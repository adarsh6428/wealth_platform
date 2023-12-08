import { ArrowCircleRight, Close } from '@mui/icons-material'
import SickOutlinedIcon from '@mui/icons-material/SickOutlined'
import { Box, Button, Drawer, useTheme } from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useHealthContext } from 'src/providers/health'

export interface IDrawerProps {
    modalBtnCaption?: string
}

export default function InsuranceFix2Display(props: IDrawerProps) {
    const { modalBtnCaption } = props
    const theme = useTheme()

    const [open, setOpen] = useState(false)
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { setHealthCoverageSelection } = useHealthContext()

    const openDialog = () => {
        setOpen(true)
    }
    const closeDailog = () => {
        setOpen(false)
    }

    const handleHealthCoverageSelection = (coverage: string) => {
        setHealthCoverageSelection(coverage)
        navigate(`/${customerId}/health-insurance/coverage`)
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
                        margin: '16px',
                    },
                }}
            >
                <Box p={2}>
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
                        alignItems="flex-end"
                        p={2}
                        borderRadius={3}
                        style={{ backgroundColor: theme.palette.info.dark }}
                        onClick={() =>
                            handleHealthCoverageSelection('Indemnity')
                        }
                    >
                        <Box flexGrow={1}>
                            <Box
                                component="img"
                                src="/assets/icons/hr_resting.svg"
                            />
                            <br />
                            Indemnity
                        </Box>
                        <Box flexShrink={1}>
                            <ArrowCircleRight />
                        </Box>
                    </Box>
                    <Box
                        display="flex"
                        alignItems="flex-end"
                        p={2}
                        borderRadius={3}
                        my={2}
                        style={{ backgroundColor: theme.palette.info.dark }}
                        onClick={() =>
                            handleHealthCoverageSelection('Critical Illness')
                        }
                    >
                        <Box flexGrow={1}>
                            <SickOutlinedIcon />
                            <br />
                            Critical Illness
                        </Box>
                        <Box flexShrink={1}>
                            <ArrowCircleRight />
                        </Box>
                    </Box>
                    <Box
                        display="flex"
                        alignItems="flex-end"
                        p={2}
                        borderRadius={3}
                        my={2}
                        style={{ backgroundColor: theme.palette.info.dark }}
                        onClick={() =>
                            handleHealthCoverageSelection('Personal Accident')
                        }
                    >
                        <Box flexGrow={1}>
                            <Box
                                component="img"
                                src="/assets/icons/personal_injury.svg"
                            />
                            <br />
                            Personal Accident
                        </Box>
                        <Box flexShrink={1}>
                            <ArrowCircleRight />
                        </Box>
                    </Box>
                </Box>
            </Drawer>
        </>
    )
}
