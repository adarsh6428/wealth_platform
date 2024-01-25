import { LoadingButton } from '@mui/lab'
import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { ButtonContainer, Header } from 'src/components'
import {
    EFundSetupSteps,
    useCustomerContext,
    useMFSetupFormContext,
} from 'src/providers'
import { nomineeSchema } from 'src/utilities'
import { NomineeForm } from '.'
import { useNomineeWrapper } from '../..'
import { NomineeShareDialog } from './NomineeShareDialog'
import { NomineeAuthentication } from './nomineeAuth'
import { AuthPrimaryClientDialog } from './nomineeAuth/AuthPrimaryClientDialog'

const MAX_NOMINEES = 3
export const NomineeWrapper = () => {
    const { customerData } = useCustomerContext()
    const { setActiveFundSetupStep, setIsFundSetupStatusOpen } =
        useMFSetupFormContext()
    const {
        nomineesAuthenticated,
        handleNext,
        addUpdateNominee,
        getCustomerNominees,
        nominees,
        savedForm,
        handleAddNominee,
        handleShareSubmit,
        handleOnDelete,
        handleOnSave,
        openNomineeAuthentication,
        setOpenNomineeAuthentication,
        isAuthPrimaryClientOpen,
        setIsAuthPrimaryClientOpen,
    } = useNomineeWrapper()

    const [isEditNomineeShareOpen, setIsEditNomineeShareOpen] = useState(false)
    const activeNominees = savedForm.filter((nominee) => nominee.isActive)
    const totalShare = activeNominees.reduce(
        (prev, { share }) => prev + (share ?? 0),
        0
    )

    const handleValidateAndNext = () => {
        if (nomineesAuthenticated) {
            setIsFundSetupStatusOpen(true)
            setActiveFundSetupStep(EFundSetupSteps.fatcaRegistration)
            return
        }
        const invalidForm = savedForm
            .filter(({ nomineeId, isActive }) => nomineeId || isActive)
            .find((nominee) => !nomineeSchema.isValidSync(nominee))
        if (totalShare === 100 && !invalidForm) return handleNext()
        return false
    }

    return (
        <Stack flex={1}>
            <Header
                options={{
                    icon: {
                        secondary: (
                            <Box
                                component="img"
                                src="/assets/icons/encrypted_icon.svg"
                            />
                        ),
                    },
                    iconAction: {
                        primary: () => {
                            setIsFundSetupStatusOpen(true)
                        },
                    },
                    text: {
                        title: 'Nominee Setup',
                        subtitle: customerData?.fullName,
                    },
                }}
            />
            <AuthPrimaryClientDialog
                open={isAuthPrimaryClientOpen}
                onClose={() => setIsAuthPrimaryClientOpen(false)}
            />
            <NomineeAuthentication
                nomineeDetails={activeNominees}
                openNomineeAuthentication={openNomineeAuthentication}
                setOpenNomineeAuthentication={setOpenNomineeAuthentication}
                getCustomerNominees={getCustomerNominees}
                authenticationDetails={nominees?.authenticationDetails}
            />
            <Stack p={2} flex={1} direction="column" gap={2}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h5" fontWeight={800}>
                        Nominee Details
                    </Typography>
                    <Box
                        component="img"
                        src="/assets/icons/adjustIcon.svg"
                        onClick={() => setIsEditNomineeShareOpen(true)}
                    />
                </Stack>
                <NomineeShareDialog
                    isEditNomineeShareOpen={isEditNomineeShareOpen}
                    setIsEditNomineeShareOpen={setIsEditNomineeShareOpen}
                    nomineeDetails={activeNominees}
                    onSave={handleShareSubmit}
                />
                {getCustomerNominees.isLoading ? (
                    <CircularProgress
                        sx={{ alignSelf: 'center' }}
                        color="secondary"
                        size={40}
                    />
                ) : (
                    activeNominees.map((nominee, index) => (
                        <NomineeForm
                            index={index}
                            key={nominee.nomineeId || nominee.id}
                            nominee={nominee}
                            onSave={handleOnSave}
                            onDelete={handleOnDelete}
                        />
                    ))
                )}

                <Button
                    variant="text"
                    color="secondary"
                    disabled={activeNominees.length === MAX_NOMINEES}
                    onClick={handleAddNominee}
                    sx={{
                        border: '1px dashed',
                        borderRadius: 0,
                        p: 1,
                    }}
                >
                    ADD ANOTHER NOMINEE
                </Button>

                <Typography variant="body2" textAlign="center">
                    {!activeNominees.length
                        ? 'At least One Nominee is required'
                        : `Up to ${MAX_NOMINEES} nominees can be added`}
                </Typography>
                {totalShare !== 100 && (
                    <Typography
                        mt="auto"
                        variant="body2"
                        textAlign="center"
                        color="error"
                    >
                        Total share must be 100%
                    </Typography>
                )}
            </Stack>
            <ButtonContainer>
                <LoadingButton
                    loading={addUpdateNominee.isLoading}
                    onClick={handleValidateAndNext}
                    // onClick={() => setOpenNomineeAuthentication(true)}
                    fullWidth
                    variant="contained"
                    disabled={activeNominees.length === 0}
                >
                    {nomineesAuthenticated
                        ? 'Save Progress'
                        : 'AUTHENTICATE NOMINEES'}
                </LoadingButton>
            </ButtonContainer>
        </Stack>
    )
}
