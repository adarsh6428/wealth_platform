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
import { useViewPort } from 'src/hooks'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import {
    AddBankAccounts,
    AddKyc,
    ExistingRecord,
    ExistingRecordDetail,
    PersonalDetails,
} from './components'
import { AddDocuments } from './components/addDocs'
import { UserCreated } from './components/clientCreated'
import { Declaration } from './components/declarations'
import { UploadDocument } from './components/uploadDocument'

export function AddClientDialog() {
    const { isMobile } = useViewPort()
    const {
        activeStep,
        formSteps,
        setIsAddClientOpen,
        isAddClientOpen,
        setActiveStep,
        reset,
        forwardAction,
        isStepperNextDisable,
    } = useAddClientContext()
    const ref = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        ref.current?.scrollTo(0, 0)
    }, [activeStep])

    const disabledPrev = useMemo(() => {
        const stepMap = {
            [EAddClientSteps.kyc]: false,
            [EAddClientSteps.personalDetails]: false,
            [EAddClientSteps.addDoc]: false,
            [EAddClientSteps.addBankAccounts]: false,
        }
        return stepMap[activeStep as keyof typeof stepMap] ?? false
    }, [activeStep])

    const disabledNext = useMemo(() => {
        const stepMap = {
            [EAddClientSteps.kyc]: false,
            [EAddClientSteps.personalDetails]: false,
            [EAddClientSteps.addDoc]: false,
            [EAddClientSteps.addBankAccounts]: false,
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
                            ? 'common.greenWarm'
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
                        // if (activeStep === EAddClientSteps.userCreated) {
                        reset()
                        // }

                        // setIsAddClientOpen(false)
                    }}
                >
                    <Close />
                </IconButton>
            </DialogTitle>
            {activeStep !== EAddClientSteps.userCreated && (
                <FormStepper
                    onChange={(value, direction) => {
                        if (direction === 'next')
                            return forwardAction.callback()
                        setActiveStep(value)
                    }}
                    steps={formSteps.filter(
                        ({ value }) => value !== EAddClientSteps.userCreated
                    )}
                    showControls
                    activeStep={activeStep}
                    disableNext={disabledNext || isStepperNextDisable}
                    disablePrev={disabledPrev}
                />
            )}

            {activeStep === EAddClientSteps.kyc && <AddKyc />}
            {activeStep === EAddClientSteps.personalDetails && (
                <PersonalDetails />
            )}
            {activeStep === EAddClientSteps.addDoc && <AddDocuments />}
            {activeStep === EAddClientSteps.addBankAccounts && (
                <AddBankAccounts />
            )}
            {activeStep === EAddClientSteps.userCreated && <UserCreated />}
            <Declaration />
            <UploadDocument />
            <ExistingRecord />
            <ExistingRecordDetail />
        </Dialog>
    )
}
