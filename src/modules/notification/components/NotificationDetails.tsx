import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Card,
    DialogTitle,
    Drawer,
    IconButton,
    Stack,
    styled,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import { SetStateAction, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { ButtonContainer } from 'src/components'
import { useLoginStore } from 'src/providers'
import { INotification, INotificationMaster } from 'src/utilities'
import { useNotifications } from '../hooks/useNotifications'

export const NotificationDetails = ({
    open,
    setFilterDetailsOpen,
    currentNotification,
}: {
    open: boolean
    setFilterDetailsOpen: React.Dispatch<SetStateAction<boolean>>
    currentNotification: INotification | undefined
}) => {
    const [showGoToPageBtn, setShowGoToPageBtn] = useState<boolean>(false)
    const [BSEId, setBseId] = useState<string>()
    const [customerId, setCustomerId] = useState<string>()
    const [notificationMaster, setNotificationMaster] =
        useState<INotificationMaster[]>()
    const navigate = useNavigate()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const { setNotificationData, notificationsMaster } = useNotifications(
        userId ?? ''
    )
    const form = useForm({
        // resolver: yupResolver(
        //     yup.object({
        //         fromDate: yup.date().required('Required Field'),
        //         toDate: yup.date().required('Required Field'),
        //     })
        // ),
    })

    useEffect(() => {
        if (currentNotification?.customerid) {
            setCustomerId(currentNotification?.customerid)
        }
        if (currentNotification?.otherkeyid) {
            setBseId(currentNotification?.otherkeyid)
        }
    }, [currentNotification])

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const notificationsRedirections = [
        {
            label: 'New lead assignment',
            Code: 'NWLA',
            redirectTo: `/sell?tab=STARTNEW&start-new-tab=customers`,
        },
        {
            label: 'Payment Failed',
            Code: 'PFAIL',
            redirectTo: '',
        },
        {
            label: 'Upsell/Cross Sell',
            Code: 'UPCR',
            redirectTo: '', // activity Present
        },
        {
            label: 'New Product Training',
            Code: 'NWPT',
            redirectTo: '', // activity Present
        },
        {
            label: 'Webinar update',
            Code: 'WBRU',
            redirectTo: '', // Not avaialable for now
        },
        {
            label: 'Agent Achievement',
            Code: 'AGBELT',
            redirectTo: `/${userId}/agent-profile/performance-tier`,
        },
        {
            label: "Client's review added",
            Code: 'CLRA',
            redirectTo: `/${userId}/agent-profile/ratings`,
        },
        {
            label: 'MF Client Auth Successful',
            Code: 'MCAS',
            redirectTo: '',
        },
        {
            label: 'Client Registration Failed',
            Code: 'CFAIL',
            redirectTo: '', // activity Present
        },
        {
            label: 'MF Trade approval',
            Code: 'MFTR',
            redirectTo: '', // activity Present
        },
        {
            label: 'MF Trade not approved',
            Code: 'MFAP',
            redirectTo: '/', // activity Present
        },
        {
            label: 'Mandate Approved',
            Code: 'MNAP',
            redirectTo: '/', // activity Present
        },
        {
            label: 'Mandate Rejected',
            Code: 'MNRJ',
            redirectTo: `/${customerId}/mutual-funds/setupForm?bseId=${BSEId}&activeStep=Mandate%20Registration`, // activity Present
        },
        {
            label: 'MF Transaction Success',
            Code: 'MFTS',
            redirectTo: '', // activity Present
        },
        {
            label: 'MF Transaction Failed',
            Code: 'MFTF',
            redirectTo: '', // activity Present
        },
        {
            label: 'NFO Update and its risk profile',
            Code: 'NFUR',
            redirectTo: '', // Similar activity Present
        },
        {
            label: 'SIP Renewal',
            Code: 'SIPREN',
            redirectTo: '', // activity Present
        },
        {
            label: 'STP Renewal',
            Code: 'STPREN',
            redirectTo: '',
        },
        {
            label: 'SWP Renewal',
            Code: 'SWPREN',
            redirectTo: '',
        },
    ]

    useEffect(() => {
        const filteredNotification = notificationsRedirections.filter(
            (page) => page.Code === currentNotification?.notificationcode
        )
        setShowGoToPageBtn(filteredNotification[0]?.redirectTo !== '')
    }, [currentNotification?.notificationcode, notificationsRedirections])

    const notificationObject = useMemo(
        () =>
            notificationsRedirections.filter(
                (page) => page.Code === currentNotification?.notificationcode
            ),
        [notificationsRedirections, currentNotification?.notificationcode]
    )

    const goToPageHandler = () => {
        navigate(notificationObject[0].redirectTo)
    }

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={() => setFilterDetailsOpen(false)}
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '520px',
                    background: '#09161C',
                },
            }}
        >
            <NotificationDetailsStyled>
                <Box sx={{ position: 'relative', height: '100Vh' }}>
                    <DialogTitle
                        component={Stack}
                        direction="row"
                        alignItems="center"
                        gap={2}
                        justifyContent="space-between"
                        position="sticky"
                        top={0}
                        zIndex={100}
                        border={0}
                        sx={{ background: '#1A2A30' }}
                    >
                        <Typography variant="h6" className="text-content">
                            {currentNotification?.notificationtitle}
                        </Typography>
                        <IconButton onClick={() => setFilterDetailsOpen(false)}>
                            <Close />
                        </IconButton>
                    </DialogTitle>

                    <Box px={2} sx={{ minHeight: '100dvh' }}>
                        <Card
                            sx={{
                                p: 2,
                                my: 2,
                            }}
                        >
                            <Box>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                    sx={{ mb: 0.5, fontWeight: 700 }}
                                >
                                    <Typography variant="h6">
                                        {currentNotification?.notificationtitle}
                                    </Typography>
                                    <Typography variant="body2">
                                        {format(
                                            new Date(
                                                currentNotification?.notificationdate.split(
                                                    'Z'
                                                )[0] ?? ''
                                            ),
                                            'hh:mm a'
                                        )}
                                    </Typography>
                                </Stack>

                                <Stack sx={{ mb: 1 }}>
                                    <Typography>
                                        {format(
                                            new Date(
                                                currentNotification?.notificationdate ??
                                                    ''
                                            ),
                                            'dd-MMM-yy EEEE'
                                        )}
                                    </Typography>
                                </Stack>

                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                    sx={{
                                        pt: 1,
                                    }}
                                    className="notificationContent"
                                >
                                    <Typography variant="body2">
                                        {
                                            currentNotification?.notificationcontent
                                        }
                                    </Typography>
                                </Stack>
                            </Box>
                        </Card>
                    </Box>
                    {showGoToPageBtn && (
                        <ButtonContainer>
                            <LoadingButton
                                loading={false}
                                fullWidth
                                onClick={() => goToPageHandler()}
                                variant="contained"
                            >
                                Go To Page
                            </LoadingButton>
                        </ButtonContainer>
                    )}
                </Box>
            </NotificationDetailsStyled>
        </Drawer>
    )
}

const NotificationDetailsStyled = styled(Stack)(({ theme }) => ({
    '.notificationContent': {
        opacity: 0.5,
    },
}))
