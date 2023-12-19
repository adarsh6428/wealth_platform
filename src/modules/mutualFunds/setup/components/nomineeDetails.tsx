import { yupResolver } from '@hookform/resolvers/yup'
import { NavigateNext } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Collapse,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
    FormProvider,
    useController,
    useForm,
    useFormContext,
    useWatch,
} from 'react-hook-form'
import { ButtonContainer, DateInput, DropDown, TextInput } from 'src/components'
import { maxDOB } from 'src/modules/addClient/constant'
import {
    TNomineeDetailsFormSchema,
    TNomineeSchema,
    shareValueResolver,
} from 'src/utilities'
import { emailPhoneBelongsToMasters } from 'src/utilities/masters'
import { useNomineeDetails } from '..'

const AdjustNomineeShare = ({
    isEditNomineeShareOpen,
    setIsEditNomineeShareOpen,
}: {
    isEditNomineeShareOpen: boolean
    setIsEditNomineeShareOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const { watch, control, setValue } =
        useFormContext<TNomineeDetailsFormSchema>()
    const shareForm = useForm<Record<string, number>>({
        resolver: yupResolver(shareValueResolver),
    })

    const nomineeShares = useWatch({ control: shareForm.control })
    const nomineeDetails = useWatch({ name: 'nominees', control })

    const handleReset = useCallback(() => {
        const shareValues = watch('nominees')?.reduce(
            (acc, nominee: TNomineeSchema) => {
                if (!nominee.isActive) return acc
                return {
                    ...acc,
                    [nominee.id]: Number(watch(`nominees.${nominee.id}.share`)),
                }
            },
            {}
        )
        shareForm.reset(shareValues)
    }, [shareForm, watch])

    useEffect(() => {
        handleReset()
    }, [handleReset, isEditNomineeShareOpen])

    const onSubmit = (values: Record<string, number>) => {
        watch('nominees')?.map((nominee: TNomineeSchema) =>
            setValue(`nominees.${nominee.id}.share`, values[nominee.id] ?? 1)
        )
        setIsEditNomineeShareOpen(false)
    }

    const total = useMemo(
        () =>
            Object.entries(nomineeShares)?.reduce(
                (acc: number, [key, value]: [string, number | undefined]) => {
                    if (
                        nomineeDetails.find(
                            (nominee) => nominee.id === Number(key)
                        )?.isActive
                    )
                        return acc + Number(value ?? 0)
                    return acc
                },
                0
            ),
        [nomineeDetails, nomineeShares]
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
                },
            }}
        >
            <FormProvider {...shareForm}>
                <Stack p={2}>
                    <Typography variant="h5" fontWeight={800}>
                        Edit Nominee Share{' '}
                    </Typography>

                    {watch('nominees')
                        ?.filter((nominee: TNomineeSchema) => nominee.isActive)
                        ?.map(({ id }) => (
                            <Stack key={watch(`nominees.${id}.name`)}>
                                {watch(`nominees.${id}.name`) && (
                                    <TextInput
                                        label={watch(`nominees.${id}.name`)}
                                        name={`${id}`}
                                        variant="light"
                                        type="number"
                                        maxLength={3}
                                    />
                                )}
                            </Stack>
                        ))}
                    {total !== 100 && (
                        <Typography color="error">
                            Total Must be 100%{' '}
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
export const NomineeDetails = () => {
    const {
        handleNext,
        nomineeDetailsForm,
        addUpdateNominee,
        getCustomerNominees,
    } = useNomineeDetails()
    const [isEditNomineeShareOpen, setIsEditNomineeShareOpen] = useState(false)
    const maxNominees = 3
    const [isNomineeDetailsExpanded, setIsNomineeDetailsExpanded] = useState(
        Array(maxNominees).fill(false)
    )
    const {
        fieldState: { error: nomineesError },
    } = useController({
        name: 'nominees',
        control: nomineeDetailsForm.control,
    })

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
                <FormProvider {...nomineeDetailsForm}>
                    <AdjustNomineeShare
                        isEditNomineeShareOpen={isEditNomineeShareOpen}
                        setIsEditNomineeShareOpen={setIsEditNomineeShareOpen}
                    />
                    {getCustomerNominees.isLoading ? (
                        <CircularProgress
                            sx={{ alignSelf: 'center' }}
                            color="secondary"
                            size={40}
                        />
                    ) : (
                        nomineeDetailsForm
                            .watch('nominees')
                            .filter((nominee) => nominee.isActive)
                            .map(({ id, nomineeId }, index) => (
                                <Card
                                    key={id}
                                    sx={{
                                        p: 2,
                                        borderRadius: 5,
                                        display: 'grid',
                                        gap: 1,
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                    >
                                        <Typography
                                            fontSize={18}
                                            fontWeight={800}
                                        >
                                            {isNomineeDetailsExpanded[index] ===
                                            true
                                                ? `Nominee ${index + 1}`
                                                : nomineeDetailsForm?.watch(
                                                        `nominees.${id}.name`
                                                    )
                                                  ? `${nomineeDetailsForm?.watch(
                                                        `nominees.${id}.name`
                                                    )}`
                                                  : `Nominee ${index + 1}`}
                                        </Typography>
                                        {isNomineeDetailsExpanded[index] ===
                                            false && (
                                            <IconButton
                                                sx={{ p: 0 }}
                                                onClick={() => {
                                                    // const nomineeToDeleteIndex =
                                                    //     nomineeDetailsForm
                                                    //         .watch('nominees')
                                                    //         .filter(
                                                    //             (n) => n.isActive
                                                    //         )
                                                    //         .findIndex(
                                                    //             (nominee) =>
                                                    //                 item.id ===
                                                    //                 nominee.id
                                                    //         )
                                                    if (nomineeId == null) {
                                                        const filteredNominees =
                                                            nomineeDetailsForm
                                                                .watch(
                                                                    'nominees'
                                                                )
                                                                .filter(
                                                                    (nominee) =>
                                                                        nominee.id !==
                                                                        id
                                                                )
                                                        nomineeDetailsForm.setValue(
                                                            'nominees',
                                                            filteredNominees
                                                        )
                                                        return
                                                    }
                                                    nomineeDetailsForm.setValue(
                                                        `nominees.${id}.isActive`,
                                                        false
                                                    )
                                                }}
                                            >
                                                <Box
                                                    component="img"
                                                    src="/assets/icons/deleteIcon.svg"
                                                />
                                            </IconButton>
                                        )}
                                    </Stack>
                                    {isNomineeDetailsExpanded[index] ===
                                        false && (
                                        <Stack direction="column">
                                            <Typography variant="body2">
                                                {
                                                    emailPhoneBelongsToMasters.find(
                                                        (relation) =>
                                                            relation.value ===
                                                            nomineeDetailsForm.watch(
                                                                `nominees.${id}.relation`
                                                            )
                                                    )?.label
                                                }
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight={800}
                                            >
                                                {nomineeDetailsForm.watch(
                                                    `nominees.${id}.share`
                                                )}
                                                % Share
                                            </Typography>
                                        </Stack>
                                    )}
                                    <Collapse
                                        in={isNomineeDetailsExpanded[index]}
                                    >
                                        <Stack>
                                            <TextInput
                                                placeholder="Enter Nominee Name"
                                                name={`nominees.${id}.name`}
                                                label="Nominee Name"
                                            />
                                            <DropDown
                                                fullWidth
                                                name={`nominees.${id}.relation`}
                                                options={
                                                    emailPhoneBelongsToMasters
                                                }
                                                label="Relationship With User"
                                                variant="dark"
                                                placeholder="Select Relationship with user"
                                            />
                                            <DateInput
                                                placeholder="Enter Date of birth"
                                                label="Date of birth"
                                                name={`nominees.${id}.dob`}
                                                disableFuture
                                            />
                                            {nomineeDetailsForm.watch(
                                                `nominees.${id}.dob`
                                            ) > maxDOB ? (
                                                <>
                                                    <TextInput
                                                        name={`nominees.${id}.guardianName`}
                                                        label="Guardian' name"
                                                        placeholder="Enter Guardian' Name"
                                                    />
                                                    <TextInput
                                                        label="Guardian PAN"
                                                        placeholder="Enter PAN"
                                                        name={`nominees.${id}.guardianPan`}
                                                    />
                                                </>
                                            ) : null}
                                            <TextInput
                                                label="PAN"
                                                placeholder="Enter PAN"
                                                name={`nominees.${id}.pan`}
                                                uppercaseOnly
                                            />

                                            <Button
                                                sx={{ mt: 2 }}
                                                variant="contained"
                                                fullWidth
                                                onClick={async () => {
                                                    const error =
                                                        await nomineeDetailsForm.trigger(
                                                            `nominees.${id}`
                                                        )

                                                    if (error) {
                                                        setIsNomineeDetailsExpanded(
                                                            (p) => {
                                                                const newExpanded =
                                                                    [...p]
                                                                newExpanded[
                                                                    index
                                                                ] = false
                                                                return newExpanded
                                                            }
                                                        )
                                                        if (
                                                            nomineeDetailsForm
                                                                .formState
                                                                .isDirty
                                                        ) {
                                                            nomineeDetailsForm.setValue(
                                                                `nominees.${id}.isAuthenticated`,
                                                                false
                                                            )
                                                        }
                                                    }
                                                }}
                                            >
                                                Save
                                            </Button>
                                        </Stack>
                                    </Collapse>
                                    {!isNomineeDetailsExpanded[index] && (
                                        <Stack
                                            onClick={() => {
                                                setIsNomineeDetailsExpanded(
                                                    (p) => {
                                                        const newExpanded = [
                                                            ...p,
                                                        ]
                                                        newExpanded[index] =
                                                            true
                                                        return newExpanded
                                                    }
                                                )
                                                nomineeDetailsForm.setValue(
                                                    `nominees.${index}.isAuthenticated`,
                                                    false
                                                )
                                            }}
                                        >
                                            <Divider />
                                            <Stack
                                                direction="row"
                                                gap={2}
                                                alignItems="center"
                                            >
                                                <Typography variant="overline">
                                                    VIEW / EDIT NOMINEE DETAILS
                                                </Typography>
                                                <NavigateNext />
                                            </Stack>
                                        </Stack>
                                    )}
                                </Card>
                            ))
                    )}
                </FormProvider>
                <Button
                    variant="text"
                    color="secondary"
                    disabled={
                        nomineeDetailsForm
                            .getValues('nominees')
                            .filter((nominee) => nominee.isActive).length >
                        maxNominees - 1
                    }
                    onClick={() => {
                        const newId =
                            (nomineeDetailsForm?.getValues('nominees')?.at(-1)
                                ?.id ?? 0) + 1
                        nomineeDetailsForm.setValue('nominees', [
                            ...nomineeDetailsForm.watch('nominees'),
                            {
                                name: '',
                                relation: '',
                                dob: new Date(),
                                pan: '',
                                share:
                                    nomineeDetailsForm.watch('nominees')
                                        .length === 0
                                        ? 100
                                        : 1,
                                id: newId,
                                isActive: true,
                                nomineeId: null,
                                isAuthenticated: false,
                                guardianName: '',
                                guardianPan: null,
                            },
                        ])
                    }}
                    sx={{
                        border: '1px dashed',
                        borderRadius: 0,
                        p: 1,
                    }}
                >
                    ADD ANOTHER NOMINEE
                </Button>
                <Typography variant="body2" textAlign="center">
                    {nomineeDetailsForm
                        .watch('nominees')
                        .filter((nominee) => nominee.isActive).length === 0
                        ? 'At least One Nominee is required'
                        : `Up to ${maxNominees} nominees can be added`}
                </Typography>
                <Typography
                    mt="auto"
                    variant="body2"
                    textAlign="center"
                    color="error"
                >
                    {nomineesError?.root?.message}
                </Typography>
            </Stack>
            <ButtonContainer>
                <Button fullWidth variant="outlined" color="secondary">
                    Save and Exit
                </Button>
                <Button onClick={handleNext} fullWidth variant="contained">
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
