import { ArrowCircleLeft, ArrowCircleRight, Close } from '@mui/icons-material'
import {
    Box,
    Card,
    CardContent,
    Container,
    Dialog,
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    Step,
    Stepper,
    Theme,
    Typography,
    alpha,
    styled,
    useMediaQuery,
} from '@mui/material'
import clsx from 'clsx'
import React, { Dispatch, SetStateAction } from 'react'
import { DarkPaper } from 'src/components'
import { useGoalsContext } from 'src/providers'
import { GoalDetails, GoalSelection, RiskProfile } from '.'

import NextButton from './NextButton'
import { AddLifeStageStep, EAddLifeSteps, useAddLife } from './useAddLife'

interface IProps {
    setOpenDialogs: Dispatch<SetStateAction<boolean>>
}
interface NextButtonProps {
    isDesktop: boolean
    onNextStep: () => void
}

const StyledStepper = styled(Stepper)(({ theme }) => ({
    '.step-indicator': {
        borderWidth: 4,
        borderRadius: 4,
        '&.active': {
            borderColor: theme.palette.success.main,
        },
    },
}))

function AddClientHeader({ setOpenDialogs }: IProps) {
    return (
        <AddLeadHeaderStyled
            sx={{
                position: 'fixed',
                top: 0,
                width: '100%',
                backgroundColor: '#000',
                padding: '16px',
                zIndex: 1000,
                boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
            }}
        >
            <Box className="icon-container">
                <Box component="img" src="/assets/images/addLead.png" />
                <Typography variant="h6" className="text-content">
                    Goal Planning
                </Typography>
            </Box>
            <Close onClick={() => setOpenDialogs(false)} />
        </AddLeadHeaderStyled>
    )
}

const AddLeadHeaderStyled = styled(Box)(({ theme }) => ({
    height: 50,
    alignItems: 'center',
    padding: theme.spacing(4),
    display: 'flex',
    justifyContent: 'space-between',
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(4),
        '.text-content': {},
    },
}))
export const AddLifeDialog: React.FC = () => {
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { openDialog, setOpenDialog, activeStep, setActiveStep } =
        useAddLife()
    const onNextStep = () => {
        if (activeStep === EAddLifeSteps.LifeStage) {
            setActiveStep(EAddLifeSteps.goalSelection)
        } else if (activeStep === EAddLifeSteps.goalSelection) {
            setActiveStep(EAddLifeSteps.goalDetails)
        } else if (activeStep === EAddLifeSteps.goalDetails) {
            setActiveStep(EAddLifeSteps.riskProfile)
        }
    }
    const onPreviousStep = () => {
        if (activeStep === EAddLifeSteps.goalSelection) {
            setActiveStep(EAddLifeSteps.LifeStage)
        } else if (activeStep === EAddLifeSteps.goalDetails) {
            setActiveStep(EAddLifeSteps.goalSelection)
        } else if (activeStep === EAddLifeSteps.riskProfile) {
            setActiveStep(EAddLifeSteps.goalDetails)
        }
    }

    const renderStepContent = () => {
        switch (activeStep) {
            case EAddLifeSteps.LifeStage:
                return (
                    <LifeStage isDesktop={isDesktop} onNextStep={onNextStep} />
                )
            case EAddLifeSteps.goalSelection:
                return (
                    <GoalSelection
                        isDesktop={isDesktop}
                        onNextStep={onNextStep}
                    />
                )
            case EAddLifeSteps.goalDetails:
                return (
                    <GoalDetails
                        isDesktop={isDesktop}
                        onNextStep={onNextStep}
                    />
                )
            case EAddLifeSteps.riskProfile:
                return (
                    <RiskProfile
                        isDesktop={isDesktop}
                        onNextStep={onNextStep}
                    />
                )

            default:
                return null
        }
    }

    return (
        <Dialog
            fullWidth
            fullScreen={!isDesktop}
            PaperComponent={DarkPaper}
            maxWidth="md"
            open={openDialog}
            sx={{
                marginTop: isDesktop ? '56px' : '',
            }}
        >
            {isDesktop ? (
                ''
            ) : (
                <AddClientHeader setOpenDialogs={setOpenDialog} />
            )}
            <Box
                sx={(theme) => ({
                    backgroundColor: alpha(theme.palette.success.main, 0.5),
                    paddingTop: 2,
                    marginTop: isDesktop ? '' : '52px',
                })}
            >
                <StyledStepper
                    alternativeLabel
                    connector={null}
                    className="custom-stepper"
                >
                    <ArrowCircleLeft onClick={onPreviousStep} />

                    {AddLifeStageStep.map((item) => (
                        <Step active={item.id === activeStep} key={item.id}>
                            <Divider
                                className={clsx('step-indicator', {
                                    active: item.id === activeStep,
                                })}
                            />

                            <Typography
                                paddingTop={2}
                                fontSize={11}
                                fontWeight={700}
                            >
                                {item.label}
                            </Typography>
                        </Step>
                    ))}

                    <ArrowCircleRight />
                </StyledStepper>
            </Box>

            {renderStepContent()}
        </Dialog>
    )
}

const LifeStage: React.FC<NextButtonProps> = ({ isDesktop, onNextStep }) => {
    const {
        selectedLifeStage,
        setSelectedLifeStage,
        setSelectedOption,
        selectedOption,
        error,
        setError,
    } = useGoalsContext()
    const radioOptionsWithImages = [
        {
            label: 'Young and single',
            value: 'YS',
            imageUrl: '/assets/images/Young_Single 1.png',
        },
        {
            label: 'Just married',
            value: 'JM',
            imageUrl: '/assets/images/Just Married 1.png',
        },
        {
            label: 'Married with kids',
            value: 'MK',
            imageUrl: '/assets/images/Married With Kids 1.png',
        },
        {
            label: 'Married with grown up children',
            value: 'MG',
            imageUrl: '/assets/images/Young_Single 1.png',
        },
        {
            label: 'Elderly',
            value: 'EL',
            imageUrl: '/assets/images/Elderly 1.png',
        },
    ]

    const selectedValues: Record<string, string[] | string> = {
        YS: 'Young and single',
        JM: 'Just married',
        MK: 'Married with kids',
        MG: 'Married with grown up children',
        EL: 'Elderly',
    }

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedOption(event.target.value)
        setError('')
        setSelectedLifeStage(event.target.value)
    }

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault()
        if (!selectedOption) {
            setError('Please select a life stage.')
            return
        }
        console.log('Selected Option Code:', selectedOption)
        const selectedValue = selectedValues[selectedOption]
        console.log('Selected Value:', selectedValue)
        onNextStep()
    }
    return (
        <form onSubmit={handleSubmit}>
            <Typography
                variant="h5"
                sx={{
                    padding: '16px',
                }}
            >
                What Life Stage Are you Currently On?
            </Typography>
            <Container
                maxWidth="md"
                sx={{ marginBottom: isDesktop ? '' : '85px' }}
            >
                <Card
                    sx={{
                        borderRadius: '20px',
                        overflow: 'hidden',
                    }}
                >
                    <CardContent>
                        <RadioGroup
                            name="lifeStage"
                            value={selectedOption}
                            onChange={handleRadioChange}
                        >
                            {radioOptionsWithImages.map((option) => (
                                <>
                                    <div
                                        key={option.value}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            marginBottom: '16px',
                                        }}
                                    >
                                        <img
                                            src={option.imageUrl}
                                            alt={option.label}
                                            style={{
                                                maxWidth: '100px',
                                                marginRight: '16px',
                                            }}
                                        />

                                        <FormControlLabel
                                            value={option.value}
                                            control={<Radio />}
                                            label={option.label}
                                        />
                                    </div>
                                    <hr
                                        style={{
                                            width: '100%',

                                            borderTop: '1px solid #ccc',
                                        }}
                                    />
                                </>
                            ))}
                        </RadioGroup>
                        {error && (
                            <Typography
                                variant="body2"
                                color="error"
                                sx={{ paddingTop: '5px' }}
                            >
                                {error}
                            </Typography>
                        )}
                    </CardContent>
                </Card>
            </Container>
            <NextButton isDesktop={isDesktop} onButtonClick={handleSubmit} />
        </form>
    )
}
