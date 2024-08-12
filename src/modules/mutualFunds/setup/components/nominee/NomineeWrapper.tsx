import { LoadingButton } from '@mui/lab'
import { Box, Button, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { ButtonContainer, Header, LoadingAnimation } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    EFundSetupSteps,
    useCustomerContext,
    useMFSetupFormContext,
} from 'src/providers'
import { Nullable, TNomineeSchema, nomineeSchema } from 'src/utilities'
import { NomineeForm } from '.'
import { useNomineeWrapper } from '../..'
import { NomineeShareDialog } from './NomineeShareDialog'
import { AuthPrimaryClientDialog } from './nomineeAuth/AuthPrimaryClientDialog'

const MAX_NOMINEES = 3
export const NomineeWrapper = () => {
    const { customerData } = useCustomerContext()
    const { setActiveFundSetupStep, toggleIsSetupStatusOpen } =
        useMFSetupFormContext()
    const {
        handleNext,
        addUpdateNominee,
        getCustomerNominees,
        nominees,
        savedForm,
        handleAddNominee,
        handleShareSubmit,
        handleOnDelete,
        handleOnSave,
        isAuthPrimaryClientOpen,
        setIsAuthPrimaryClientOpen,
        activeNominees,
        isNomineeAuthenticatedResp,
    } = useNomineeWrapper()
    const { isDesktop } = useViewPort()

    const [nomineeError, setNomineeError] =
        useState<Nullable<TNomineeSchema>>(null)
    const [isEditNomineeShareOpen, setIsEditNomineeShareOpen] = useState(false)

    const totalShare = activeNominees.reduce(
        (prev, { share }) => prev + (share ?? 0),
        0
    )

    const handleValidateAndNext = () => {
        if (isNomineeAuthenticatedResp) {
            setActiveFundSetupStep(
                EFundSetupSteps.fatcaRegistration,
                {
                    stat: 'true',
                },
                { replace: true }
            )
            return
        }
        const invalidForm = savedForm
            .filter(({ nomineeId, isActive }) => nomineeId || isActive)
            .find((nominee) => !nomineeSchema.isValidSync(nominee))

        setNomineeError(invalidForm as unknown as TNomineeSchema)
        if (totalShare === 100 && !invalidForm) return handleNext()
        console.log({ invalidForm })
        return false
    }

    return (
        <Stack flex={1} minHeight="100dvh">
            <Header
                options={{
                    icon: {
                        secondary: (
                            <Box
                                component="img"
                                src="/assets/icons/encrypted_icon.svg"
                                alt="encryp"
                            />
                        ),
                    },
                    iconAction: {
                        primary: () => {
                            toggleIsSetupStatusOpen(true, undefined, {
                                replace: true,
                            })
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
            {/* <NomineeAuthentication
                nomineeDetails={activeNominees}
                getCustomerNominees={getCustomerNominees}
                authenticationDetails={nominees?.authenticationDetails}
            /> */}
            <Stack p={2} flex={1} direction="column" gap={2}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h5" fontWeight={800}>
                        Nominee Details
                    </Typography>
                    <Box
                        component="img"
                        src="/assets/icons/adjustIcon.svg"
                        onClick={() => setIsEditNomineeShareOpen(true)}
                        alt="adjust"
                    />
                </Stack>
                <NomineeShareDialog
                    isEditNomineeShareOpen={isEditNomineeShareOpen}
                    setIsEditNomineeShareOpen={setIsEditNomineeShareOpen}
                    nomineeDetails={activeNominees}
                    onSave={handleShareSubmit}
                />
                {getCustomerNominees.isLoading ? (
                    <LoadingAnimation />
                ) : (
                    activeNominees.map((nominee, index) => (
                        <NomineeForm
                            isEdit={!isNomineeAuthenticatedResp}
                            index={index}
                            key={nominee.nomineeId || nominee.id}
                            nominee={nominee}
                            onSave={handleOnSave}
                            onDelete={handleOnDelete}
                            nomineeError={nomineeError}
                            setNomineeError={setNomineeError}
                        />
                    ))
                )}

                {!isNomineeAuthenticatedResp && (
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
                )}

                {!isNomineeAuthenticatedResp && (
                    <Typography variant="body2" textAlign="center">
                        {!activeNominees.length
                            ? 'At least One Nominee is required'
                            : `Up to ${MAX_NOMINEES} nominees can be added`}
                    </Typography>
                )}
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
            <ButtonContainer
                noBackground={isDesktop}
                sx={{
                    justifyContent: isDesktop
                        ? 'flex-end!important'
                        : 'inherit',
                }}
            >
                <LoadingButton
                    loading={addUpdateNominee.isLoading}
                    onClick={handleValidateAndNext}
                    // onClick={() => setOpenNomineeAuthentication(true)}
                    fullWidth
                    variant="contained"
                    disabled={activeNominees.length === 0}
                    sx={{ maxWidth: isDesktop ? '350px' : 'inherit' }}
                >
                    {isNomineeAuthenticatedResp
                        ? 'Save Progress'
                        : 'AUTHENTICATE NOMINEES'}
                </LoadingButton>
            </ButtonContainer>
        </Stack>
    )
}
