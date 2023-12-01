import {
    ArrowBack,
    Image,
    MoreVert,
    OpenInFull,
    Upload,
} from '@mui/icons-material'
import { Box, Container, Divider, useTheme } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'

export function AdditionalDocument() {
    const navigate = useNavigate()
    const theme = useTheme()

    return (
        <Container>
            <Header
                options={{
                    text: {
                        title: 'Additional Docs Required',
                        subtitle: '#XXXXXXX-xxx | Rohan Sharma',
                    },
                    icon: {
                        primary: <ArrowBack />,
                        secondary: <MoreVert />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Box
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    borderRadius: 3,
                    padding: 2,
                }}
            >
                <Box display="flex" alignContent="center" alignItems="center">
                    <Box flexGrow={1}>
                        <Image />
                    </Box>
                    <Box flexShrink={1} p={1}>
                        <OpenInFull />
                    </Box>
                </Box>
                <Box fontWeight="fontWeightBold" py={2} fontSize={20}>
                    HDFC Click 2 Protect Super Life
                </Box>
                <Box fontSize={13}>Submitted on 1at Aug, 23 (3 days ago)</Box>
            </Box>

            <Box fontSize={24} mt={2} pb={1}>
                Additional Docs Required
            </Box>
            <Box
                display="flex"
                alignContent="center"
                alignItems="center"
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    borderRadius: 3,
                    padding: 2,
                }}
            >
                <Box flexGrow={1}>
                    <Box fontWeight="fontWeightBold" pb={1} fontSize={20}>
                        Electricity Bill
                    </Box>
                    <Box fontSize={13}>Requested Today</Box>
                </Box>
                <Box flexShrink={1} p={1}>
                    <Upload />
                </Box>
            </Box>

            <Box
                display="flex"
                alignContent="center"
                alignItems="center"
                mt={1}
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    borderRadius: 3,
                    padding: 2,
                }}
            >
                <Box flexGrow={1}>
                    <Box fontWeight="fontWeightBold" pb={1} fontSize={20}>
                        Telephone Bill
                    </Box>
                    <Box fontSize={13}>Requested Today</Box>
                </Box>
                <Box flexShrink={1} p={1}>
                    <Upload />
                </Box>
            </Box>
            <Box
                display="flex"
                alignContent="center"
                alignItems="center"
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    borderRadius: 3,
                    padding: 2,
                    marginY: 1,
                }}
            >
                <Box flexGrow={1}>
                    <Box fontWeight="fontWeightBold" pb={1} fontSize={20}>
                        Medical Fitness Certificate
                    </Box>
                    <Box fontSize={13}>Requested Yesterday</Box>
                </Box>
                <Box flexShrink={1} p={1}>
                    <Upload />
                </Box>
            </Box>
            <Box px={10} my={2}>
                <Divider />
            </Box>
            <Box
                display="flex"
                alignContent="center"
                alignItems="center"
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    borderRadius: 3,
                    padding: 2,
                }}
            >
                <Box flexGrow={1}>
                    <Box fontWeight="fontWeightBold" pb={1} fontSize={20}>
                        Residence NOC
                    </Box>
                    <Box fontSize={13}>Uploaded Yesterday</Box>
                </Box>
                <Box flexShrink={1} p={1}>
                    <Upload />
                </Box>
            </Box>
        </Container>
    )
}
