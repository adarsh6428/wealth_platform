import { CategoryOutlined, CreditCard } from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    Dialog,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { useQueryClient } from 'react-query'
import { useLocation, useSearchParams } from 'react-router-dom'
import { ButtonContainer } from 'src/components'
import { useAddClientContext, useCustomerContext } from 'src/providers'
import { ProfileShortName } from '../constant'
import { useCustomerStore } from '../hooks'

const fnaBenefits = [
    { label: 'Suggesting appropriate products.', icon: <CategoryOutlined /> },
    {
        label: 'Financial positioning of your client.',
        icon: <Box component="img" src="/assets/icons/readiness_score.svg" />,
    },
    { label: 'Assessing client’s pay capabilities.', icon: <CreditCard /> },
    {
        label: 'Adding points to your overall score.',
        icon: <Box component="img" src="/assets/icons/jump_to_element.svg" />,
    },
]
const FnaRecommendedDialog = () => {
    const { reset } = useAddClientContext()
    const [_, setSearchParams] = useSearchParams()
    const { pathname } = useLocation()
    const isAddingJointHolders = pathname.includes('mutual-funds')
    const { customerId } = useCustomerStore()

    return (
        <FnaRecommendedStyled>
            <Box display="flex" justifyContent="space-between">
                <Typography variant="h6">Financial Need Analysis</Typography>
                <Chip
                    label="Recommended"
                    sx={{
                        backgroundColor: '#00BF4D',
                        textTransform: 'uppercase',
                        color: 'common.black',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: 0,
                    }}
                />
            </Box>
            <Typography
                textAlign="start"
                textTransform="inherit"
                variant="overline"
                fontWeight={400}
                lineHeight="24px"
            >
                Provide individuals with a comprehensive assessment of their
                financial situation and offer personalized recommendations to
                achieve their financial goals.
            </Typography>
            {!isAddingJointHolders && (
                <Button
                    href={`${customerId}/fna`}
                    onClick={() => {
                        setSearchParams()
                        reset()
                    }}
                    variant="contained"
                    sx={{ backgroundColor: 'primary.main' }}
                >
                    Start FNA
                </Button>
            )}
        </FnaRecommendedStyled>
    )
}
const SkipFNA = ({
    isSkippingFna,
    setIsSkippingFna,
}: {
    isSkippingFna: boolean
    setIsSkippingFna: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const { reset } = useAddClientContext()
    const [searchParams, setSearchParams] = useSearchParams()
    const theme = useTheme()
    return (
        <SkipFnaStyled open={isSkippingFna}>
            <Stack className="dialog-content" direction="column">
                <Typography variant="h5" fontWeight={800}>
                    Are you sure to skip FNA?
                </Typography>
                <Typography variant="overline"> FNA helps in...</Typography>
                <Stack className=" benefits " direction="column">
                    {fnaBenefits.map((item) => (
                        <Box key={item.label} display="flex" gap={2}>
                            {item.icon}
                            <Typography
                                lineHeight="24px"
                                textTransform="inherit"
                                variant="overline"
                                fontWeight={400}
                            >
                                {item.label}
                            </Typography>
                        </Box>
                    ))}
                </Stack>

                <Stack gap={1}>
                    <Button
                        onClick={() => {
                            setSearchParams()
                            reset()
                        }}
                        variant="contained"
                        sx={{
                            backgroundColor: theme.palette.common.redWarning,
                        }}
                    >
                        {' '}
                        SKIP FNA
                    </Button>
                    <Button
                        onClick={() => setIsSkippingFna(false)}
                        variant="darkOutlined"
                        sx={{
                            backgroundColor: theme.palette.common.black,
                            color: theme.palette.primary.main,
                        }}
                    >
                        CANCEL
                    </Button>
                </Stack>
            </Stack>
        </SkipFnaStyled>
    )
}
export function UserCreated() {
    const [isSkippingFna, setIsSkippingFna] = useState(false)
    const { clientData, setIsAddClientOpen, reset } = useAddClientContext()
    const [searchParams] = useSearchParams()
    const { pathname } = useLocation()
    const isAddingJointHolders = pathname.includes('mutual-funds')
    const { profilePhoto } = useCustomerContext()
    const { customerId } = useCustomerStore()
    const queryClient = useQueryClient()

    const customerProfilePhoto = useMemo(
        () =>
            clientData?.docs?.find((doc) => doc.shortname === ProfileShortName)
                ?.docpath || profilePhoto,
        [clientData?.docs, profilePhoto]
    )

    queryClient.refetchQueries('getCustomersWithPendingFna')
    queryClient.refetchQueries('getCustomersWithPendingApplications')
    return (
        <Stack height="100%" bgcolor="background.default" pb={6}>
            <UserCreatedStyled direction="column">
                <Typography textAlign="center" variant="h4" fontWeight={800}>
                    Client ID Created!
                </Typography>
                <Stack gap={1}>
                    <Box
                        className="user-image"
                        component="img"
                        src={customerProfilePhoto}
                    />
                    <Typography
                        textTransform="uppercase"
                        fontSize={18}
                        fontWeight={800}
                    >
                        {clientData?.fullName}
                    </Typography>
                    <Typography variant="h6">#{customerId}</Typography>
                </Stack>

                {!isSkippingFna ? (
                    <FnaRecommendedDialog />
                ) : (
                    <SkipFNA
                        isSkippingFna={isSkippingFna}
                        setIsSkippingFna={setIsSkippingFna}
                    />
                )}
            </UserCreatedStyled>
            <ButtonContainer noBackground>
                <Button
                    onClick={() => {
                        if (!isAddingJointHolders) return setIsSkippingFna(true)
                        setIsAddClientOpen(false)
                        reset()
                    }}
                    variant="text"
                    sx={{ flex: 1, color: 'common.redWarning' }}
                >
                    {' '}
                    {!isAddingJointHolders ? 'Skip FNA' : 'Next'}
                </Button>
            </ButtonContainer>
        </Stack>
    )
}

const FnaRecommendedStyled = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.background.default,
    padding: theme.spacing(2),
    borderRadius: 18,
    gap: theme.spacing(1),
    [theme.breakpoints.up('md')]: {
        width: '60%',
        alignSelf: 'center',
    },
}))

const UserCreatedStyled = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.common.greenWarm,
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(3),
    padding: theme.spacing(2),
    textAlign: 'center',
    position: 'relative',

    '.user-image': {
        alignSelf: 'center',
        height: 150,
        width: 150,
        borderRadius: '100%',
        backgroundColor: theme.palette.common.black,
        boxSizing: 'border-box',
        border: '5px solid',
    },
}))

const SkipFnaStyled = styled(Dialog)(({ theme }) => ({
    '.dialog-content': {
        padding: theme.spacing(2),
        gap: theme.spacing(2),
        '.benefits': {
            gap: theme.spacing(1),
        },
    },
}))
