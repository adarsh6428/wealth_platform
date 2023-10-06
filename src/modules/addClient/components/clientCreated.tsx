import { CategoryOutlined, CreditCard } from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    Dialog,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { ButtonContainer } from 'src/components'
import { useAddClientContext } from 'src/providers'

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
export function UserCreated() {
    const [isSkippingFna, setIsSkippingFna] = useState(false)
    const { setIsAddClientOpen } = useAddClientContext()
    const { clientData } = useAddClientContext()

    const FnaRecommendedDialog = () => (
        <FnaRecommendedStyled>
            <Box display="flex" justifyContent="space-between">
                <Typography variant="h6">Financial Need Analysis</Typography>
                <Chip label="Recommended" color="success" />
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
            <Button
                href="/ch123UsEr1d/fna"
                onClick={() => setIsAddClientOpen(false)}
                variant="contained"
                color="info"
            >
                Start FNA
            </Button>
        </FnaRecommendedStyled>
    )

    const SkipFNA = () => (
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
                        onClick={() => setIsAddClientOpen(false)}
                        variant="contained"
                        color="info"
                    >
                        {' '}
                        SKIP FNA
                    </Button>
                    <Button
                        onClick={() => setIsSkippingFna(false)}
                        variant="outlined"
                        color="secondary"
                    >
                        CANCEL
                    </Button>
                </Stack>
            </Stack>
        </SkipFnaStyled>
    )

    return (
        <Stack height="100%">
            <UserCreatedStyled direction="column">
                <Typography textAlign="center" variant="h4" fontWeight={800}>
                    Client ID Created!
                </Typography>
                <Box
                    className="user-image"
                    component="img"
                    src={
                        clientData?.docs.find(
                            (item) => item.type === 'Client Profile Photo'
                        )?.artifacts[0].path
                    }
                />
                <Typography fontSize={18} fontWeight={800}>
                    {clientData?.fullName ?? 'Kevin Peterson'}
                </Typography>
                <Typography variant="h6">userId</Typography>
                {!isSkippingFna ? <FnaRecommendedDialog /> : <SkipFNA />}
            </UserCreatedStyled>
            <ButtonContainer>
                <Button
                    onClick={() => setIsSkippingFna(true)}
                    variant="text"
                    color="secondary"
                    sx={{ flex: 1 }}
                >
                    {' '}
                    Skip FNA
                </Button>
            </ButtonContainer>
        </Stack>
    )
}

const FnaRecommendedStyled = styled(Stack)(({ theme }) => ({
    backgroundColor: theme.palette.primary.main,
    padding: theme.spacing(2),
    borderRadius: 18,
    gap: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
        width: '60%',
        alignSelf: 'center',
    },
}))

const UserCreatedStyled = styled(Stack)(({ theme }) => ({
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    textAlign: 'center',
    position: 'relative',

    '.user-image': {
        alignSelf: 'center',
        height: 150,
        width: 150,
        borderRadius: '100%',
        backgroundColor: theme.palette.common.black,
    },
}))

const SkipFnaStyled = styled(Dialog)(({ theme }) => ({
    borderRadius: 5,
    '.dialog-content': {
        padding: theme.spacing(2),
        gap: theme.spacing(2),
        '.benefits': {
            gap: theme.spacing(2),
        },
    },
}))
