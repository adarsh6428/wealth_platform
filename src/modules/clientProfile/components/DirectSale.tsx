import {
    DirectionsCarOutlined,
    Groups2Outlined,
    SickOutlined,
    Support,
} from '@mui/icons-material'
import {
    Box,
    Card,
    CircularProgress,
    Container,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useKYCStatus } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { useDirectSale } from '..'

export const DirectSale = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const [loaderIndex, setLoaderIndex] = useState<string>('')
    const [showLoader, setShowLoader] = useState<boolean>(false)
    const { getLifeRedirectUrl } = useDirectSale(setShowLoader)
    const { handleVerifyKYCStatus, isApiFetching } = useKYCStatus()

    const saleProductsList = [
        {
            id: 1,
            name: 'Life Insurance',
            productItem: [
                {
                    name: 'Explore Plans',
                    icon: <Support />,
                    link: '',
                    onClick: () =>
                        navigate(`/${customerData?.customerId}/life-insurance`),
                    disabled: false,
                },
            ],
        },
        {
            id: 2,
            name: 'Mutual Funds',
            productItem: [
                {
                    name: 'Explore Funds',
                    icon: <Groups2Outlined />,
                    link: `/${customerData?.customerId}/mutual-funds`,
                    onClick: () => {},
                    disabled: false,
                },
            ],
        },
        {
            id: 3,
            name: 'Health Insurance ',
            productItem: [
                {
                    name: 'Indemnity',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/hr_resting.svg"
                        />
                    ),
                    link: '',
                    onClick: () => getLifeRedirectUrl.mutate('HEALTH'),
                    disabled: true,
                },
                {
                    name: 'Critical Illness',
                    icon: <SickOutlined />,
                    link: '',
                    onClick: () => getLifeRedirectUrl.mutate('HEALTH'),
                    disabled: true,
                },
                {
                    name: 'Personal Accident',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/personal_injury.svg"
                        />
                    ),
                    link: '',
                    onClick: () => getLifeRedirectUrl.mutate('HEALTH'),
                    disabled: true,
                },
            ],
        },
        {
            id: 4,
            name: 'Motor Insurance',
            productItem: [
                {
                    name: 'Car Insurance',
                    icon: <DirectionsCarOutlined />,
                    link: '',
                    onClick: () => getLifeRedirectUrl.mutate('MOTOR'),
                    disabled: true,
                },
                {
                    name: 'Bike Insurance',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/motorcycle.svg"
                        />
                    ),
                    link: '',
                    onClick: () => getLifeRedirectUrl.mutate('MOTOR'),
                    disabled: true,
                },
            ],
        },
        // {
        //     id: 5,
        //     name: 'Fixed Deposits',
        //     productItem: [
        //         {
        //             name: 'Explore Options',
        //             icon: (
        //                 <Box
        //                     component="img"
        //                     src="/assets/icons/deployed_code.svg"
        //                 />
        //             ),
        //             link: `/${customerData?.customerId}/fixed-deposits/details`,
        //             onClick: () => {},
        //         },
        //     ],
        // },
        // {
        //     id: 6,
        //     name: 'Loans',
        //     productItem: [
        //         {
        //             name: 'Explore Options',
        //             icon: (
        //                 <Box
        //                     component="img"
        //                     src="/assets/icons/deployed_code.svg"
        //                 />
        //             ),
        //             link: '',
        //             onClick: () => {},
        //         },
        //     ],
        // },
    ]

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Direct Sale',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <DirectSaleStyles>
                {saleProductsList.map((saleItems) => (
                    <Stack gap={2} key={saleItems.id}>
                        <Typography variant="h4">{saleItems.name}</Typography>

                        {saleItems.productItem.map((product) =>
                            product?.link === '' ? (
                                <Card
                                    sx={{
                                        p: 1.8,
                                        borderRadius: 4,
                                        opacity: product.disabled ? 0.5 : 1,
                                        pointerEvents: product.disabled
                                            ? 'none'
                                            : 'auto',
                                    }}
                                    key={product.name}
                                    onClick={() => {
                                        product?.onClick()
                                        setLoaderIndex(product.name)
                                        setShowLoader(true)
                                    }}
                                >
                                    <Stack
                                        flexDirection="row"
                                        alignItems="center"
                                        gap={2}
                                    >
                                        <IconButton className="product-icon">
                                            {product.icon}
                                        </IconButton>
                                        <Typography variant="h5">
                                            {product.name}
                                        </Typography>
                                        {showLoader &&
                                            product.name === loaderIndex && (
                                                <CircularProgress
                                                    color="secondary"
                                                    size="20px"
                                                />
                                            )}
                                    </Stack>
                                </Card>
                            ) : (
                                <Card
                                    sx={{ p: 1.8, borderRadius: 4 }}
                                    key={product.name}
                                    onClick={(e) =>
                                        handleVerifyKYCStatus(product.link)
                                    }
                                >
                                    <Stack
                                        flexDirection="row"
                                        alignItems="center"
                                        gap={2}
                                    >
                                        <IconButton className="product-icon">
                                            {product.icon}
                                        </IconButton>
                                        <Typography variant="h5">
                                            {product.name}
                                        </Typography>
                                        {isApiFetching && (
                                            <CircularProgress
                                                color="secondary"
                                                size="20px"
                                            />
                                        )}
                                    </Stack>
                                </Card>
                            )
                        )}
                    </Stack>
                ))}
            </DirectSaleStyles>
        </Container>
    )
}

const DirectSaleStyles = styled(Stack)(({ theme }) => ({
    padding: theme.spacing(2),
    gap: theme.spacing(4),
    '.product-icon': {
        width: theme.spacing(6),
        height: theme.spacing(6),
        backgroundColor: theme.palette.success.light,
    },
    '.link': {
        textDecoration: 'none',
    },
}))
