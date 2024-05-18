import { Close } from '@mui/icons-material'
import { Dialog } from '@mui/material'
import { DarkPaper, FormStepper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { EMinorAccountSetupSteps, useMFSetupFormContext } from 'src/providers'
import { MinorDetailsAndDocs } from '.'
import { MinorBankAccountDetails } from './minorBankDetails'

interface IMinorAccountSetupProps {
    isAddingForMinor: boolean
    setIsAddingForMinor: React.Dispatch<React.SetStateAction<boolean>>
    activeStep: EMinorAccountSetupSteps
    setActiveStep: (step: EMinorAccountSetupSteps) => void
}
export const minorAccountSetupSteps = [
    'Details and Docs',
    'Bank Account Credentials',
] as EMinorAccountSetupSteps[]
export const MinorAccountSetup = ({
    isAddingForMinor,
    setActiveStep,
    setIsAddingForMinor,
    activeStep,
}: IMinorAccountSetupProps) => {
    const { setMinorDetails } = useMFSetupFormContext()
    const { isMobile } = useViewPort()
    return (
        <Dialog
            open={isAddingForMinor}
            // fullScreen
            PaperComponent={DarkPaper}
            PaperProps={{
                sx: {
                    maxHeight: '100%',
                    height: '100%',
                    m: 0,
                },
            }}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
        >
            <Header
                disableBack
                centerAligned={false}
                options={{
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => setIsAddingForMinor(false),
                    },
                    text: {
                        title: 'Minor’s Details',
                    },
                }}
            />
            <FormStepper
                // showControls
                variant="secondary"
                onChange={(step: EMinorAccountSetupSteps) =>
                    setActiveStep(step)
                }
                activeStep={activeStep}
                steps={minorAccountSetupSteps.map((steps) => ({
                    label: steps,
                    value: steps,
                }))}
            />
            {activeStep === EMinorAccountSetupSteps.detailsAndDocs && (
                <MinorDetailsAndDocs
                    setIsAddingForMinor={setIsAddingForMinor}
                />
            )}
            {activeStep === EMinorAccountSetupSteps.addBankAccount && (
                <MinorBankAccountDetails
                    onSuccessAction={() => {
                        setIsAddingForMinor(false)
                        setMinorDetails((prev) => {
                            if (!prev) return null
                            return {
                                ...prev,
                                isMinorSetupComplete: true,
                            }
                        })
                    }}
                    skipForNowAction={() => setIsAddingForMinor(false)}
                />
            )}
        </Dialog>
    )
}
