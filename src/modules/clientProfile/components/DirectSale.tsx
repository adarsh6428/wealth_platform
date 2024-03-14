import {
    DirectionsCarOutlined,
    Groups2Outlined,
    SickOutlined,
    Support,
} from '@mui/icons-material'
import { Box, Card, IconButton, Stack, Typography, styled } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useKYCStatus } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { handleExternalSiteOpen } from 'src/utilities'
import { useDirectSale } from '..'

export const DirectSale = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const { handleVerifyKYCStatus } = useKYCStatus()
    const { directSaleResponse, getLifeRedirectUrl, setProductType } =
        useDirectSale()

    const handleProductSale = (link?: string) => {
        if (!link) return
        if (window.flutter_inappwebview) {
            handleExternalSiteOpen(link)
            return
        }
        window.open(link, '_blank')
    }

    if (getLifeRedirectUrl.isSuccess) {
        handleProductSale(directSaleResponse?.redirection_url)
    }
    const saleProductsList = [
        {
            id: 1,
            name: 'Life Insurance',
            productItem: [
                {
                    name: 'Explore Plans',
                    icon: <Support />,
                    link: '',
                    onClick: () => {
                        setProductType('HEALTH')
                    },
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
                    onClick: () => {
                        setProductType('HEALTH')
                    },
                },
                {
                    name: 'Critical Illness',
                    icon: <SickOutlined />,
                    link: '',
                    onClick: () => {
                        setProductType('HEALTH')
                    },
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
                    onClick: () => {
                        setProductType('HEALTH')
                    },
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
                    onClick: () => {
                        setProductType('MOTOR')
                    },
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
                    onClick: () => {
                        setProductType('MOTOR')
                    },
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
        <>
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
                                    sx={{ p: 1.8, borderRadius: 4 }}
                                    key={product.name}
                                    onClick={product?.onClick}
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
                                    </Stack>
                                </Card>
                            ) : (
                                <Link
                                    key={product.name}
                                    className="link"
                                    to={product.link}
                                    onClick={handleVerifyKYCStatus}
                                >
                                    <Card sx={{ p: 1.8, borderRadius: 4 }}>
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
                                        </Stack>
                                    </Card>
                                </Link>
                            )
                        )}
                    </Stack>
                ))}
            </DirectSaleStyles>
        </>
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
