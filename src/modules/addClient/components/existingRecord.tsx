import { Close, LocalPhoneOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Dialog,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import {
    useAddClientContext,
    useAgentContext,
    useCustomerContext,
} from 'src/providers'

export const ExistingRecord = () => {
    const { clientData } = useAddClientContext()
    const { agentDetails } = useAgentContext()
    const [searchParam, setSearchParam] = useSearchParams()
    const existing = searchParam.get('existing')
    const isOpen = useMemo(
        () => ['PROSPECT', 'LEAD', 'CUSTOMER'].includes(existing ?? ''),
        [existing]
    )
    const handleClose = () => {
        searchParam.delete('existing')
        setSearchParam(searchParam, { replace: true })
    }
    const handleViewMore = () => {
        searchParam.delete('existing')
        searchParam.set('existingDetail', 'true')
        setSearchParam(searchParam)
    }
    const { profilePhoto } = useCustomerContext()
    const { isMobile, isDesktop } = useViewPort()

    return (
        <Dialog
            open={isOpen}
            onClose={handleClose}
            PaperProps={{
                sx: {
                    maxHeight: '100%',
                    height: '100%',
                    m: 0,
                },
            }}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
        >
            <Stack height="100%">
                <Stack
                    direction="column"
                    flex="1"
                    p={2}
                    bgcolor="background.default"
                >
                    <IconButton
                        sx={{ alignSelf: 'flex-end' }}
                        onClick={handleClose}
                    >
                        <Close />
                    </IconButton>
                    <Typography variant="h4" sx={{ fontWeight: 800 }} mt={2.5}>
                        Existing{' '}
                        {existing === 'PROSPECT' ? 'Prospect' : 'Record'} Found!
                    </Typography>
                    <Typography variant="body1" my={2} sx={{ opacity: 0.5 }}>
                        For the provided PAN ({clientData?.panNumber}){' '}
                        {!!clientData?.aadharNumber &&
                            `and Aadhaar (${clientData?.aadharNumber})`}
                    </Typography>
                    <Stack
                        direction="row"
                        gap={2}
                        my={2.5}
                        alignItems=" center"
                    >
                        <Box>
                            <Box
                                component="img"
                                borderRadius="50%"
                                src={profilePhoto}
                                height={60}
                                width={60}
                                sx={{ objectFit: 'cover' }}
                            />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 800 }}>
                            {clientData?.fullName}
                        </Typography>
                    </Stack>
                    <Stack gap={1} mb={2}>
                        {clientData?.customerFamily ? (
                            <>
                                <Typography
                                    variant="body1"
                                    sx={{ opacity: 0.6 }}
                                >
                                    Family Member To
                                </Typography>
                                <Typography variant="h6">
                                    {clientData?.customerFamily}
                                </Typography>
                            </>
                        ) : null}
                    </Stack>
                    <Stack gap={1} mb={2}>
                        <Typography variant="body1" sx={{ opacity: 0.6 }}>
                            Added On
                        </Typography>
                        <Typography variant="h6">
                            {clientData?.addedOn
                                ? format(
                                      new Date(clientData.addedOn),
                                      'dd-MMM-yyyy'
                                  )
                                : 'Not Found'}
                        </Typography>
                    </Stack>
                    <Stack
                        direction="row"
                        gap={2}
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack gap={1} mb={2}>
                            <Typography variant="body1" sx={{ opacity: 0.6 }}>
                                Added By
                            </Typography>
                            <Typography variant="h6">
                                {clientData?.addedByName || 'Not Found'}
                            </Typography>
                        </Stack>
                        <IconButton
                            sx={{
                                bgcolor: 'common.themeBgGreen',
                                width: '44px',
                                height: '44px',
                            }}
                            href={`tel:${agentDetails?.mobileNumber}`}
                            disableRipple
                        >
                            <LocalPhoneOutlined />
                        </IconButton>
                    </Stack>
                </Stack>
                <Box
                    p={2}
                    bgcolor="common.black"
                    sx={{
                        display: isDesktop ? 'flex' : '',
                        justifyContent: isDesktop ? 'flex-end' : 'inherit',
                    }}
                >
                    <Button
                        color="primary"
                        onClick={handleViewMore}
                        fullWidth
                        sx={{ maxWidth: isDesktop ? '250px' : 'inherit' }}
                    >
                        View More Detail
                    </Button>
                </Box>
            </Stack>
        </Dialog>
    )
}
