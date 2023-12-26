import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { ButtonContainer } from 'src/components'
import { nomineeSchema } from 'src/utilities'
import { useNomineeWrapper } from '../hooks'
import { NomineeForm } from './NomineeForm'
import { NomineeShareDialog } from './NomineeShareDialog'

const MAX_NOMINEES = 3
export const NomineeWrapper = () => {
    const {
        handleNext,
        addUpdateNominee,
        getCustomerNominees,
        nominees,
        savedForm,
        handleAddNominee,
        handleShareSubmit,
        handleAuthenticateNominee,
        handleOnDelete,
        handleOnSave,
    } = useNomineeWrapper()

    const [isEditNomineeShareOpen, setIsEditNomineeShareOpen] = useState(false)
    const activeNominees = savedForm.filter((nominee) => nominee.isActive)
    const totalShare = activeNominees.reduce(
        (prev, { share }) => prev + (share ?? 0),
        0
    )

    const handleValidateAndNext = () => {
        const invalidForm = savedForm.find(
            (nominee) => !nomineeSchema.isValidSync(nominee)
        )
        if (totalShare === 100 && !invalidForm) return handleNext()
        return false
    }

    return (
        <Stack flex={1}>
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
                {/* {!nominees?.nomineeAuthenticationDetails?.isAuthenticated &&
                    nominees?.nomineeAuthenticationDetails?.returnUrl && (
                        <Button
                            onClick={handleAuthenticateNominee}
                            variant="contained"
                            fullWidth
                        >
                            Authenticate Nominees
                        </Button>
                    )} */}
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
                <Button fullWidth variant="outlined" color="secondary">
                    Save and Exit
                </Button>
                <Button
                    onClick={handleValidateAndNext}
                    fullWidth
                    variant="contained"
                >
                    {addUpdateNominee.isLoading ? (
                        <CircularProgress color="secondary" size={20} />
                    ) : (
                        'Next Step'
                    )}
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
