import { ErrorOutlined, LockPerson, Park, Spa } from '@mui/icons-material'
import {
    Card,
    CardContent,
    Container,
    FormControlLabel,
    IconButton,
    Radio,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoalsContext } from 'src/providers'
import NextButton from './NextButton'

interface RiskProfileProps {
    isDesktop: boolean
    onNextStep: () => void
}
export const RiskProfile: React.FC<RiskProfileProps> = ({
    isDesktop,
    onNextStep,
}) => {
    const { error, setError } = useGoalsContext()
    const [selectedRiskOption, setSelectedRiskOption] = useState('')
    const navigate = useNavigate()
    const radioOptionsWithImages = [
        {
            label: 'I don’t want to lose any of my principal under any circumstances no matter how low my return is.',
            value: 'LRLR',
            riskLevel: 'LOW RISK, LOW RETURNS',
            riskColor: ' #008000',
            icon: <LockPerson />,
            style: {
                color: '#475569',
            },
        },
        {
            label: 'While I don’t want to risk my principal, I want more income than FDs usually pay.',
            value: 'LRMR',
            riskLevel: 'LOW RISK, MEDIUM RETURNS',
            riskColor: '#FFFF00',
            icon: <Spa />,
            style: {
                color: '#000000',
            },
        },
        {
            label: 'I need stable income and return on investments much better than secure return products, even if it means marginal erosion of capital.',
            value: 'MRMR',
            riskLevel: 'MEDIUM RISK, MEDIUM RETURNS',
            riskColor: '#FFA500',
            icon: <ErrorOutlined />,
            style: {
                color: '#FFFF',
            },
        },
        {
            label: 'I believe in the power of compounding income and the potential for gain from stocks and want a combination of the two, even if that means periodic losses.',
            value: 'HRHR',
            riskLevel: 'HIGH RISK, HIGH RETURNS',
            riskColor: '#FF0000',
            icon: <Park />,
            style: {
                color: '#FFFF',
            },
        },
    ]
    const handleSubmit = () => {
        if (selectedRiskOption.length === 0) {
            setError('Please select at least one Risk')

            return
        }
        console.log('Selected Risk:', selectedRiskOption)
        onNextStep()
        navigate('/intiateplaning')
    }
    return (
        <>
            <Typography
                variant="h5"
                sx={{
                    padding: '16px',
                }}
            >
                Select the one answer that resembles most to your philosophy
                towards investing.
            </Typography>
            <Container
                maxWidth="md"
                sx={{ marginBottom: isDesktop ? '' : '85px' }}
            >
                <form onSubmit={handleSubmit}>
                    <Card
                        sx={{
                            borderRadius: '20px',
                            overflow: 'hidden',
                        }}
                    >
                        <CardContent>
                            {radioOptionsWithImages.map((option) => (
                                <div
                                    key={option.value}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        marginBottom: '16px',
                                        padding: '8px',
                                        marginTop: '10px',
                                    }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            width: '100%',
                                        }}
                                    >
                                        <FormControlLabel
                                            value={option.value}
                                            control={<Radio />}
                                            label={option.label}
                                            checked={
                                                selectedRiskOption ===
                                                option.value
                                            }
                                            onChange={() =>
                                                setSelectedRiskOption(
                                                    option.value
                                                )
                                            }
                                        />
                                    </div>

                                    <div
                                        style={{
                                            width: '100%',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            paddingLeft: '30px',
                                            paddingRight: '10px',
                                        }}
                                    >
                                        <div>
                                            <Typography
                                                variant="body1"
                                                sx={{
                                                    backgroundColor:
                                                        option.riskColor,
                                                    marginTop: '10px',
                                                    display: 'inline-block',
                                                    padding: '4px 8px',
                                                    borderRadius: '4px',
                                                    color: option.style
                                                        ? option.style.color
                                                        : 'inherit',
                                                    fontSize: '12px',
                                                    fontWeight: 700,
                                                }}
                                            >
                                                {option.riskLevel}
                                            </Typography>
                                        </div>
                                        <div>
                                            <IconButton>
                                                {option.icon}
                                            </IconButton>
                                        </div>
                                    </div>

                                    <hr
                                        style={{
                                            width: '100%',
                                            borderTop: '1px solid #ccc',
                                        }}
                                    />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </form>
                {error && (
                    <Typography
                        variant="body2"
                        color="error"
                        sx={{ paddingTop: '5px', paddingLeft: '10px' }}
                    >
                        {error}
                    </Typography>
                )}
            </Container>
            <NextButton isDesktop={isDesktop} onButtonClick={handleSubmit} />
        </>
    )
}
