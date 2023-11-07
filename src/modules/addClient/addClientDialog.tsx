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

import { useViewPort } from 'src/hooks'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { AddKyc } from './components'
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
    } = useAddClientContext()

    return (
        // <Box>
        <Dialog
            fullWidth
            PaperComponent={DarkPaper}
            maxWidth="md"
            fullScreen={isMobile}
            open={isAddClientOpen}
            onClose={() => setIsAddClientOpen(false)}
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
                            ? '#1A2A30'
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

                <IconButton onClick={() => setIsAddClientOpen(false)}>
                    <Close />
                </IconButton>
            </DialogTitle>
            {activeStep !== EAddClientSteps.userCreated && (
                <FormStepper
                    onChange={(step) => setActiveStep(step)}
                    steps={formSteps.filter(
                        ({ label }) => label !== 'User Created'
                    )}
                    activeStep={activeStep}
                    // showControls
                />
            )}

            {activeStep === EAddClientSteps.kyc && <AddKyc />}
            {activeStep === EAddClientSteps.addDetail && <AddDetail />}
            {activeStep === EAddClientSteps.addDoc && (
                <AddDocuments setActiveStep={setActiveStep} />
            )}
            {activeStep === EAddClientSteps.declaration && <Declaration />}
            {activeStep === EAddClientSteps.userCreated && <UserCreated />}
        </Dialog>
        // </Box>
    )
}
