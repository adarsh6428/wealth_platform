import { Box, Stack } from '@mui/material'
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
        // page1Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        // page2Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        // page3Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
        // page4Ref: React.MutableRefObject<Nullable<HTMLDivElement>>
    }
    isGeneratingPdf: boolean
}

export const FnaReport = ({ refs, isGeneratingPdf }: FnaReportProps) => {
    const { reportRef } = refs
    return (
        <>
            {/* <Backdrop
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
            </Backdrop> */}
            <Stack
                id="fna-report-container"
                ref={reportRef}
                sx={{
                    // overflowX: isGeneratingPdf ? 'visible' : 'auto',
                    zIndex: '-99999',
                    width: '100%',
                    display: 'none',
                    mt: '-6335px', // 905 * 7 pages
                }}
            >
                <Box>
                    <FnaReportPage1 />
                </Box>
                <Box>
                    <FnaReportPage2 />
                </Box>
                <Box>
                    <FnaReportPage3 />
                </Box>
                <Box>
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
