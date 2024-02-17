import {
    Backdrop,
    Box,
    CircularProgress,
    Stack,
    Typography,
} from '@mui/material'
import { Nullable } from 'src/utilities'
import {
    FnaReportPage1,
    FnaReportPage3,
    FnaReportPage4,
    FnaReportPage7,
} from '.'
import { FnaReportPage2 } from './FnaReportPage2'
import { FnaReportPage5 } from './FnaReportPage5'
import { FnaReportPage6 } from './FnaReportPage6'

interface FnaReportProps {
    refs: {
        reportRef: React.MutableRefObject<Nullable<HTMLDivElement>>
        page1Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        page2Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        page3Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        page4Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
    }
    isGeneratingPdf: boolean
}

export const FnaReport = ({ refs, isGeneratingPdf }: FnaReportProps) => {
    const { page1Ref, page2Ref, page3Ref, page4Ref, reportRef } = refs
    return (
        <>
            <Backdrop
                open={isGeneratingPdf}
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
                ref={reportRef}
                sx={{
                    overflowX: isGeneratingPdf ? 'visible' : 'auto',
                    zIndex: '-99999',
                    width: '100%',
                    display: 'none',
                    mt: '-6335px', // 905 * 7 pages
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
                <Box>
                    <FnaReportPage5 />
                </Box>
                <Box>
                    <FnaReportPage6 />
                </Box>
                <Box>
                    <FnaReportPage7 />
                </Box>
            </Stack>
        </>
    )
}
