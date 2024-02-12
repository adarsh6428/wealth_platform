import {
    Backdrop,
    Box,
    CircularProgress,
    Stack,
    Typography,
} from '@mui/material'
import { Nullable } from 'src/utilities'
import { FnaReportPage1, FnaReportPage2 } from '.'
import { FnaReportPage3 } from './FnaReportPage3'
import { FnaReportPage4 } from './FnaReportPage4'

interface FnaReportProps {
    refs: {
        page1Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        page2Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        page3Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        page4Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
    }
    isDownloading: boolean
}

export const FnaReport = ({ refs, isDownloading }: FnaReportProps) => {
    const { page1Ref, page2Ref, page3Ref, page4Ref } = refs
    return (
        <>
            <Backdrop
                open={isDownloading}
                sx={{
                    zIndex: 1000,
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                }}
            >
                <Stack
                    sx={{
                        flex: 1,
                        height: '100%',
                        minHeight: '100vh',
                        maxWidth: '100vw',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Stack
                        sx={{
                            borderRadius: 4,
                            p: 4,
                            bgcolor: 'background.paper',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 4,
                        }}
                    >
                        <CircularProgress size={36} />
                        <Typography variant="h5">
                            Generating Report...
                        </Typography>
                    </Stack>
                </Stack>
            </Backdrop>
            <Stack
                sx={{
                    overflowX: isDownloading ? 'visible' : 'auto',
                    zIndex: '-99999',
                    width: '100%',
                    display: 'none',
                    mt: '-3620px', // 900 * 4 pages
                }}
            >
                <Box ref={page1Ref}>
                    <FnaReportPage1 />
                </Box>
                <Box ref={page2Ref}>
                    <FnaReportPage2 />
                </Box>
                <Box ref={page3Ref}>
                    <FnaReportPage3 />
                </Box>
                <Box ref={page4Ref}>
                    <FnaReportPage4 />
                </Box>
            </Stack>
        </>
    )
}
