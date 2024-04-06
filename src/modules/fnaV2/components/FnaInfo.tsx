import { BorderColorOutlined } from '@mui/icons-material'
import { Button, Container, Stack } from '@mui/material'
import { Fragment, useEffect, useRef } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import {
    IFNAGroup,
    IInvestingAttitudeGroup,
    TFNAGroupName,
} from 'src/utilities'
import { FnaPreview, FnaScore } from '.'
import { FnaV2Constants } from '../constants/fnaV2.constants'
import { useFnaInfo } from '../hooks/useFnaInfo'
import { FnaGroup } from './FnaGroup'
import { FnaReport } from './FnaReportPdf'
import { useFnaReport } from './FnaReportPdf/useFnaReport'
import { RetirementFNA } from './RetirementFNA'

export const FnaInfo = () => {
    const { isMobile } = useViewPort()

    const ref = useRef<HTMLDivElement | null>(null)
    const { customerData } = useCustomerContext()
    const FNAQuestions = Object.entries(FnaV2Constants(customerData)) as [
        TFNAGroupName,
        IFNAGroup | IInvestingAttitudeGroup,
    ][]
    const {
        isGeneratingPdf,
        refs,
        handleGeneratePDF: handleDownload,
    } = useFnaReport()
    const navigate = useNavigate()
    const {
        retirementData,
        onRetirementSubmit,
        retirementForm,
        fnaForm,
        handleNext,
        setShowFnaPreview,
        showFnaPreview,
        handlePreview,
        setShowScore,
        showScore,
    } = useFnaInfo()

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [showFnaPreview])
    if (!fnaForm || !retirementForm) return
    return (
        <Container disableGutters={isMobile}>
            <FnaReport refs={refs} isGeneratingPdf={isGeneratingPdf} />
            <Stack ref={ref}>
                <Header
                    options={{
                        text: {
                            title: 'Financial Profile Assesment',
                            subtitle: customerData?.fullName,
                        },
                        iconAction: {
                            primary: () => navigate(-1),
                            secondary: () => setShowFnaPreview((p) => !p),
                        },
                        icon: {
                            secondary: showFnaPreview ? (
                                <BorderColorOutlined />
                            ) : null,
                        },
                    }}
                />
                <Container>
                    <FormProvider {...fnaForm}>
                        <FnaScore
                            open={showScore && !isGeneratingPdf}
                            setOpen={setShowScore}
                            onShareClick={handleDownload}
                        />
                        <Stack pt={2} spacing={2}>
                            {showFnaPreview ? (
                                <FnaPreview retirementData={retirementData} />
                            ) : (
                                <Stack gap={1}>
                                    {FNAQuestions.map(([key, fna], index) => (
                                        <Fragment key={fna.value}>
                                            <FnaGroup fna={fna} index={index} />
                                            {key === 'financialSafeguards' && (
                                                <FormProvider
                                                    {...retirementForm}
                                                >
                                                    <RetirementFNA
                                                        onRetirementSubmit={
                                                            onRetirementSubmit
                                                        }
                                                    />
                                                </FormProvider>
                                            )}
                                        </Fragment>
                                    ))}
                                </Stack>
                            )}
                        </Stack>
                    </FormProvider>
                    <Stack
                        direction="column"
                        gap={2}
                        py={2}
                        bgcolor={
                            showFnaPreview
                                ? 'background.paper'
                                : 'background.default'
                        }
                    >
                        <Button
                            onClick={handleNext}
                            fullWidth
                            variant="contained"
                        >
                            Calculate Score
                        </Button>
                        {!showFnaPreview && (
                            <Button
                                onClick={handlePreview}
                                fullWidth
                                variant="outlined"
                            >
                                See Preview
                            </Button>
                        )}
                    </Stack>
                </Container>
            </Stack>
        </Container>
    )
}
