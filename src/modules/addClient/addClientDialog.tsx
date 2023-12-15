import { Close } from '@mui/icons-material'
import {
    Box,
    Dialog,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { DarkPaper, FormStepper } from 'src/components'

import { useEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { AddBankAccounts, AddKyc } from './components'
import { AddDetail } from './components/addDetails'
import { AddDocuments } from './components/addDocs'
import { UserCreated } from './components/clientCreated'
import { Declaration } from './components/declarations'

export function AddClientDialog() {
    const { isMobile } = useViewPort()
    const {
        activeStep,
        formSteps,
        setIsAddClientOpen,
        isAddClientOpen,
        setActiveStep,
        setClientData,
        setIsSkippingKyc,
    } = useAddClientContext()
    const [searchParams, setSearchParams] = useSearchParams()
    const ref = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        ref.current?.scrollTo(0, 0)
    }, [activeStep])

    const disabledPrev = useMemo(() => {
        const stepMap = {
            [EAddClientSteps.kyc]: true,
            [EAddClientSteps.addDetail]: false,
            [EAddClientSteps.addDoc]: true,
            [EAddClientSteps.addBankAccounts]: false,
        }
        return stepMap[activeStep as keyof typeof stepMap] ?? false
    }, [activeStep])

    const disabledNext = useMemo(() => {
        const stepMap = {
            [EAddClientSteps.kyc]: true,
            [EAddClientSteps.addDetail]: true,
            [EAddClientSteps.addDoc]: false,
            [EAddClientSteps.addBankAccounts]: true,
        }
        return stepMap[activeStep as keyof typeof stepMap] ?? false
    }, [activeStep])

    return (
        <Dialog
            fullWidth
            PaperComponent={DarkPaper}
            maxWidth="md"
            fullScreen={isMobile}
            open={isAddClientOpen}
            onClose={() => setIsAddClientOpen(false)}
            PaperProps={{ ref }}
        >
            <DialogTitle
                component={Stack}
                direction="row"
                alignItems="center"
                gap={2}
                justifyContent="flex-end"
                position="sticky"
                top={0}
                zIndex={100}
                sx={{
                    p: 1,
                    backgroundColor:
                        activeStep === EAddClientSteps.userCreated
                            ? 'success.main'
                            : 'common.black',
                }}
                border={0}
            >
                {activeStep !== EAddClientSteps.userCreated && (
                    <Box component="img" src="/assets/icons/addUserIcon.svg" />
                )}
                {activeStep !== EAddClientSteps.userCreated && (
                    <Typography flex={1} variant="h6" className="text-content">
                        Add New Client
                    </Typography>
                )}

                <IconButton
                    onClick={() => {
                        if (activeStep === EAddClientSteps.userCreated) {
                            setClientData(null)
                            setActiveStep(EAddClientSteps.kyc)
                            setIsSkippingKyc(false)
                            const urlParams = new URLSearchParams(searchParams)
                            urlParams.delete('addClientStep')
                            setSearchParams(urlParams)
                        }

                        setIsAddClientOpen(false)
                    }}
                >
                    <Close />
                </IconButton>
            </DialogTitle>
            {activeStep !== EAddClientSteps.userCreated && (
                <FormStepper
                    onChange={(step) => setActiveStep(step)}
                    steps={formSteps.filter(
                        ({ value }) => value !== EAddClientSteps.userCreated
                    )}
                    showControls
                    activeStep={activeStep}
                    disableNext={disabledNext}
                    disablePrev={disabledPrev}
                />
            )}

            {activeStep === EAddClientSteps.kyc && <AddKyc />}
            {activeStep === EAddClientSteps.addDetail && <AddDetail />}
            {activeStep === EAddClientSteps.addDoc && <AddDocuments />}
            {activeStep === EAddClientSteps.addBankAccounts && (
                <AddBankAccounts />
            )}
            {activeStep === EAddClientSteps.userCreated && <UserCreated />}
            <Declaration />
        </Dialog>
    )
}
