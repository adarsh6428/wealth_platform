import { Close } from '@mui/icons-material'
import {
    Box,
    Dialog,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import { DarkPaper, FormStepper } from 'src/components'

import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { AddKyc } from './components'

export function AddClientDialog() {
    const theme = useTheme()
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'))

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
            fullScreen={fullScreen}
            open={isAddClientOpen}
        >
            <DialogTitle
                component={Stack}
                direction="row"
                alignItems="center"
                gap={2}
                sx={{ p: 1 }}
            >
                <Box component="img" src="/assets/icons/addUserIcon.svg" />
                <Typography flex={1} variant="h6" className="text-content">
                    Add New Client
                </Typography>

                <IconButton onClick={() => setIsAddClientOpen(false)}>
                    <Close />
                </IconButton>
            </DialogTitle>
            <FormStepper
                onChange={(step) => setActiveStep(step)}
                steps={formSteps}
                activeStep={activeStep}
            />

            {activeStep === EAddClientSteps.kyc && <AddKyc />}
            {/* {activeStep === EAddClientSteps.addDetail && (
                <AddDetail setActiveStep={setActiveStep} />
            )}
            {activeStep === EAddClientSteps.addDoc && (
                <AddDocuments setActiveStep={setActiveStep} />
            )}
            {activeStep === EAddClientSteps.declaration && <Declaration />} */}
        </Dialog>
        // </Box>
    )
}
