import {
    DirectionsCarOutlined,
    Groups2Outlined,
    SickOutlined,
    Support,
} from '@mui/icons-material'
import { Box, Card, IconButton, Stack, Typography, styled } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'

export const DirectSale = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()

    const saleProductsList = [
        {
            id: 1,
            name: 'Life Insurance',
            productItem: [
                {
                    name: 'Explore Plans',
                    icon: <Support />,
                    link: '#',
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
                    link: '#',
                },
                {
                    name: 'Critical Illness',
                    icon: <SickOutlined />,
                    link: '#',
                },
                {
                    name: 'Personal Accident',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/personal_injury.svg"
                        />
                    ),
                    link: '#',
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
                    link: '#',
                },
                {
                    name: 'Bike Insurance',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/motorcycle.svg"
                        />
                    ),
                    link: '#',
                },
            ],
        },
        {
            id: 5,
            name: 'Fixed Deposits',
            productItem: [
                {
                    name: 'Explore Options',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/deployed_code.svg"
                        />
                    ),
                    link: `/${customerData?.customerId}/fixed-deposits/details`,
                },
            ],
        },
        {
            id: 6,
            name: 'Loans',
            productItem: [
                {
                    name: 'Explore Options',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/deployed_code.svg"
                        />
                    ),
                    link: '#',
                },
            ],
        },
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

                        {saleItems.productItem.map((product) => (
                            <Link
                                to={product.link}
                                key={product.name}
                                className="link"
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
                        ))}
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
