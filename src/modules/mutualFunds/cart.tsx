import { Close, ContentCopy, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    Dialog,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import {
    EFundSetupSteps,
    useMutualFundsContext,
} from 'src/providers/mutualFunds'
import { getFriendlyDateOfMonth } from 'src/utilities'
import { CutOffTimings } from './CutOffTimings'

const AuthLinkDialog = ({
    showAuthLink,
    setShowAuthLink,
}: {
    showAuthLink: boolean
    setShowAuthLink: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const theme = useTheme()
    const linkText = 'https://wealth-right.com/1041019'
    return (
        <Dialog
            open={showAuthLink}
            PaperProps={{
                sx: {
                    position: 'absolute',
                    bottom: 0,
                    borderRadius: 4,
                    width: '90%',
                    backgroundColor: theme.palette.background.paper,
                    display: 'grid',
                    gap: 2,
                    p: 2,
                },
            }}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Typography variant="h4" fontWeight={800}>
                    Authorization Link
                </Typography>
                <IconButton onClick={() => setShowAuthLink(false)}>
                    <Close />
                </IconButton>
            </Stack>
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Typography variant="overline" textTransform="inherit">
                    {linkText.slice(0, 24)}...
                </Typography>
                <IconButton
                    onClick={() => navigator.clipboard.writeText(linkText)}
                >
                    <ContentCopy />
                </IconButton>
            </Stack>
            <Button variant="contained">Send Via email</Button>
            <Button variant="outlined" color="secondary">
                Send Via whatsapp
            </Button>
            <Button variant="outlined" color="secondary">
                Send Via sms
            </Button>
        </Dialog>
    )
}

export function Cart() {
    const {
        mutualFundsCart,
        removeFromCart,
        selectMFCartForAuth,
        unSelectMFCartForAuth,
        isMutualFundSetupComplete,
        sendAuthLink,
    } = useMutualFundsContext()
    const { symbol } = useCountryContext()
    const navigate = useNavigate()
    const [showAuthLink, setShowAuthLink] = useState(false)
    const [showSendAuthLink, setSendShowAuthLink] = useState(true)
    const [selectedCarts, setSelectedCarts] = useState<number[]>([])
    const { customerId, BSEStarClientCode } = useParams()
    const [searchParam] = useSearchParams()

    const bseId = BSEStarClientCode ?? searchParam.get('bseId')

    const checkboxHandler = (cartId: number) => {
        const selectedArray = selectedCarts
        if (!selectedArray.includes(cartId)) {
            setSelectedCarts((prev) => [cartId, ...prev])
            selectMFCartForAuth(cartId)
        } else {
            setSelectedCarts((prev) => prev.filter((el) => el !== cartId))
            unSelectMFCartForAuth({ cartId: cartId.toString(), user: 'agent' })
        }
    }

    const handleDelete = (cartId: number) => {
        removeFromCart(cartId)
        setSelectedCarts((prev) => prev.filter((el) => el !== cartId))
    }
    const { isDesktop } = useViewPort()
    return (
        <Container sx={{ px: 0 }}>
            <Stack minHeight="100vh">
                <AuthLinkDialog
                    setShowAuthLink={setShowAuthLink}
                    showAuthLink={showAuthLink}
                />
                <Stack flex={1}>
                    <Header
                        options={{
                            text: {
                                title: 'MF Investments Cart',
                            },
                            icon: {
                                secondary: <InfoOutlined />,
                            },
                            iconAction: {
                                primary: () => {
                                    navigate(-1)
                                },
                            },
                        }}
                    />
                    <Stack direction="column" flex={1} p={2} gap={2}>
                        <Typography variant="h4" fontWeight={800}>
                            {mutualFundsCart?.length ?? 0} Mutual Funds
                        </Typography>
                        {mutualFundsCart?.map((item) => (
                            <Card
                                key={item.cartid}
                                sx={{
                                    p: 2,
                                    backgroundColor: 'background.paper',
                                    display: 'grid',
                                    gap: 1,
                                    borderRadius: 5,
                                }}
                            >
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack
                                        direction="row"
                                        gap={1}
                                        alignItems="center"
                                    >
                                        <Checkbox
                                            sx={{ p: 0 }}
                                            checked={selectedCarts.includes(
                                                item.cartid
                                            )}
                                            onClick={() =>
                                                checkboxHandler(item.cartid)
                                            }
                                        />
                                        <Typography
                                            variant="caption"
                                            fontSize={11}
                                        >
                                            {item.goalorfinancialsecuritylink}
                                        </Typography>
                                    </Stack>
                                    <IconButton
                                        onClick={() =>
                                            handleDelete(item.cartid)
                                        }
                                        sx={{ p: 0 }}
                                    >
                                        <Box
                                            component="img"
                                            src="/assets/icons/deleteIcon.svg"
                                            alt="delete-icon"
                                        />
                                    </IconButton>
                                </Stack>
                                <Typography variant="h6">
                                    {' '}
                                    {item.fundname}
                                </Typography>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="column">
                                        <Typography
                                            variant="body2"
                                            fontWeight={700}
                                            textTransform="inherit"
                                        >
                                            {item.type}
                                        </Typography>
                                        {item.type === 'SIP' && (
                                            <Typography
                                                variant="caption"
                                                fontSize={11}
                                            >
                                                {item?.sipfreq?.toUpperCase() ===
                                                'DAILY'
                                                    ? 'daily'
                                                    : `${item?.sipfreq?.toLowerCase()} on ${getFriendlyDateOfMonth(item?.sipdate ?? 1)}`}
                                                , {item?.noOfInstallments}{' '}
                                                installments
                                            </Typography>
                                        )}
                                    </Stack>
                                    <Typography variant="h6">
                                        {symbol} {item.amount}
                                    </Typography>
                                </Stack>
                            </Card>
                        ))}
                        <CutOffTimings />
                    </Stack>
                </Stack>

                <ButtonContainer
                    sx={{
                        justifyContent: isDesktop
                            ? 'flex-end!important'
                            : 'inherit',
                    }}
                >
                    {bseId ? (
                        <Button
                            key="sendAuthLink"
                            onClick={sendAuthLink}
                            fullWidth
                            variant="contained"
                            disabled={selectedCarts.length === 0}
                            sx={{ maxWidth: isDesktop ? '350px' : 'inherit' }}
                        >
                            SEND AUTHORIZATION LINK
                        </Button>
                    ) : (
                        <Link
                            to={`/${customerId}/mutual-funds/setupForm?activeStep=${EFundSetupSteps.accountSetup}`}
                            style={{ width: '100%' }}
                        >
                            <Button
                                key="startMFSetup"
                                variant="contained"
                                fullWidth
                                sx={{
                                    maxWidth: isDesktop ? '350px' : 'inherit',
                                }}
                            >
                                START MUTUAL FUND SETUP
                            </Button>
                        </Link>
                    )}
                </ButtonContainer>
            </Stack>
        </Container>
    )
}
