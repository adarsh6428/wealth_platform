import MoreVertIcon from '@mui/icons-material/MoreVert'
import {
    Box,
    Card,
    CardContent,
    Typography,
    styled,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'

export function FnaHome() {
    const navigator = useNavigate()
    const theme = useTheme()
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'))

    const redirectTo = (featureName: string) => {
        const url = 'fna/'.concat('', featureName).concat('', 'Home')
        window.location.href = url
    }
    const FnaFeatures = [
        {
            status: 'Pending',
            title: 'Emergency Fund',
            image: '/assets/images/EF.png',
            name: 'EmergencyFund',
        },
        {
            status: 'Pending',
            title: 'Life Insurance',
            image: '/assets/images/LI.png',
            name: 'LifeInsurance',
        },
        {
            status: 'Pending',
            title: 'Debt Diagnosis',
            image: '/assets/images/DD.png',
            name: 'DebtDiagnosis',
        },
        {
            status: 'Pending',
            title: 'Spending Habit',
            image: '/assets/images/SH.png',
            name: 'SpendingHabit',
        },
        {
            status: 'Pending',
            title: 'Financial Appetite',
            image: '/assets/images/FA.png',
            name: 'FinancialAppetite',
        },
    ]
    return (
        <Box>
            <FnaStyled>
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-evenly',
                        alignItems: 'center',
                        marginBottom: '16px',
                        paddingTop: '15px',
                    }}
                >
                    <Card className="cardMain">
                        <CardContent>
                            <Typography variant="h6" component="div">
                                Overall FNA Score{' '}
                            </Typography>
                            <Typography variant="h5">0/100</Typography>
                        </CardContent>
                    </Card>

                    <Card className="cardMain">
                        <CardContent>
                            <Typography variant="h6" component="div">
                                FNA Completion
                            </Typography>
                            <Typography variant="h5">0%</Typography>
                        </CardContent>
                    </Card>
                </div>

                <div className="container">
                    {FnaFeatures.map((option) => (
                        <Link
                            to={'fna/'.concat(option.name)}
                            key={option.status}
                        >
                            <Card className="cardSection">
                                <CardContent>
                                    <div className="cardcontent">
                                        <div>
                                            <img
                                                src={option.image}
                                                alt={`${option.title}`}
                                                style={{
                                                    maxWidth: '100px',
                                                    marginRight: '16px',
                                                }}
                                            />
                                        </div>
                                        <div className="flex-dir-col">
                                            <div
                                                className="cardStatus"
                                                style={{}}
                                            >
                                                {option.status}
                                            </div>
                                            <div>{option.title}</div>
                                        </div>
                                        <div>
                                            <MoreVertIcon
                                                style={{ color: '#666666' }}
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </FnaStyled>
        </Box>
    )
}

const FnaStyled = styled(Box)(({ theme }) => ({
    '.cardMain': {
        borderRadius: '20px',
        backgroundColor: '#666666',
    },
    '.container': {
        padding: '20px',
    },
    '.cardSection': {
        borderRadius: '15px',
        marginBottom: '1.25rem',
    },
    '.cardcontent': {
        display: 'flex',
        justifyContent: 'space-between',
        position: 'relative',
        top: '10px',
    },
    '.cardStatus': {
        backgroundColor: '#666666',
        padding: '4px 30px',
        borderRadius: '6px',
        marginBottom: '5px',
    },
    '.flex-dir-col': {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'start',
    },
}))
