import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Dialog, Stack, Typography } from '@mui/material'
import React, { useCallback, useEffect, useMemo } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { ButtonContainer, TextInput } from 'src/components'
import { TNomineeSchema, shareValueResolver } from 'src/utilities'

interface IAdjustNomineeShare {
    isEditNomineeShareOpen: boolean
    setIsEditNomineeShareOpen: React.Dispatch<React.SetStateAction<boolean>>
    nomineeDetails: TNomineeSchema[]
    onSave: (values: Record<string, number>) => void
}

export const NomineeShareDialog = ({
    isEditNomineeShareOpen,
    setIsEditNomineeShareOpen,
    nomineeDetails,
    onSave,
}: IAdjustNomineeShare) => {
    const shareForm = useForm<Record<string, number>>({
        resolver: yupResolver(shareValueResolver),
    })

    const activeNominees = useMemo(
        () => nomineeDetails.filter(({ isActive }) => !!isActive),
        [nomineeDetails]
    )

    const nomineeShares = useWatch({ control: shareForm.control })

    const handleReset = useCallback(() => {
        const shareValues = activeNominees?.reduce(
            (acc, nominee: TNomineeSchema) => ({
                ...acc,
                [nominee.id]: nominee.share,
            }),
            {}
        )
        shareForm.reset(shareValues)
    }, [activeNominees, shareForm])

    useEffect(() => {
        handleReset()
    }, [handleReset, isEditNomineeShareOpen])

    const onSubmit = (values: Record<string, number>) => {
        // if (shareForm.formState.isDirty) {
        onSave(values)
        // }
        setIsEditNomineeShareOpen(false)
    }

    const total = useMemo(
        () =>
            Object.entries(nomineeShares)?.reduce(
                (acc: number, [key, value]: [string, number | undefined]) => {
                    if (
                        activeNominees?.find(
                            (nominee) => nominee.id === Number(key)
                        )?.isActive
                    )
                        return acc + Number(value ?? 0)
                    return acc
                },
                0
            ),
        [activeNominees, nomineeShares]
    )

    return (
        <Dialog
            open={isEditNomineeShareOpen}
            fullWidth
            PaperProps={{
                sx: {
                    backgroundColor: 'background.default',
                    overflowY: 'scroll',
                    borderRadius: 4,
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                },
            }}
        >
            <FormProvider {...shareForm}>
                <Stack p={2}>
                    <Typography variant="h5" fontWeight={800}>
                        Edit Nominee Share{' '}
                    </Typography>

                    {activeNominees
                        ?.filter((nominee: TNomineeSchema) => nominee.isActive)
                        ?.map(({ id, name }, index) => (
                            <Stack key={id}>
                                <TextInput
                                    label={name || `Nominee ${index + 1}`}
                                    name={`${id}`}
                                    variant="light"
                                    type="number"
                                    maxLength={3}
                                />
                            </Stack>
                        ))}
                    {total !== 100 && (
                        <Typography color="error">
                            Total Must be 100%
                        </Typography>
                    )}
                    <Stack
                        mt={5}
                        direction="row"
                        justifyContent="space-between"
                    >
                        <Typography variant="body1">Total</Typography>
                        <Typography
                            variant="h6"
                            color={
                                total !== 100 ? 'error.main' : 'common.white'
                            }
                        >
                            {total}%
                        </Typography>
                    </Stack>
                </Stack>
            </FormProvider>
            <ButtonContainer noBackground>
                <Button
                    onClick={() => {
                        handleReset()
                        setIsEditNomineeShareOpen(false)
                    }}
                    fullWidth
                    variant="text"
                    color="secondary"
                >
                    Cancel
                </Button>
                <Button
                    onClick={shareForm.handleSubmit(onSubmit)}
                    fullWidth
                    variant="contained"
                >
                    Save
                </Button>
            </ButtonContainer>
        </Dialog>
    )
}
