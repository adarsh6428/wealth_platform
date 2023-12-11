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
import { useMemo, useState } from 'react'
import {
    FormProvider,
    useController,
    useFormContext,
    useWatch,
} from 'react-hook-form'
import {
    ButtonContainer,
    DarkPaper,
    DateInput,
    DropDown,
    InputWrapper,
    TextInput,
} from 'src/components'
import { maxDOB } from 'src/modules/addClient/constant'
import { TNomineeDetailsFormSchema, TNomineeSchema } from 'src/utilities'
import { emailPhoneBelongsToMasters } from 'src/utilities/masters'
import { useNomineeDetails } from '..'

const AdjustNomineeShare = ({
    isEditNomineeShareOpen,
    setIsEditNomineeShareOpen,
}: {
    isEditNomineeShareOpen: boolean
    setIsEditNomineeShareOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const { watch, trigger, control } =
        useFormContext<TNomineeDetailsFormSchema>()

    const {
        fieldState: { error },
    } = useController({ name: 'nominees', control })
    const nominee = useWatch({ name: 'nominees' })
    const total = useMemo(
        () =>
            nominee
                ?.filter((nominee: TNomineeSchema) => nominee.isActive)
                ?.reduce(
                    (acc: number, curr: TNomineeSchema) =>
                        acc + Number(curr.share),
                    0
                ),
        [nominee]
    )

    return (
        <Dialog
            open={isEditNomineeShareOpen}
            PaperComponent={DarkPaper}
            fullWidth
            PaperProps={{
                sx: {
                    height: '60%',
                    overflowY: 'scroll',
                },
            }}
        >
            <InputWrapper label="" error={!!error} helperText={error?.message}>
                <Stack p={2} key="editNomineeShare">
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
                                        name={`nominees.${id}.share`}
                                        variant="light"
                                        type="number"
                                    />
                                )}
                            </Stack>
                        ))}
                    <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body1">Total</Typography>
                        <Typography
                            variant="h6"
                            color={
                                total !== 100 ? 'error.main' : 'common.white'
                            }
                        >
                            {total > 100 ? '100' : total}%
                        </Typography>
                    </Stack>
                </Stack>
                <ButtonContainer noBackground>
                    <Button
                        onClick={() => setIsEditNomineeShareOpen(false)}
                        fullWidth
                        variant="text"
                        color="secondary"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={async (e) => {
                            // if (total !== 100) {
                            //     setError('nominees', {
                            //         message: 'Total share must be 100%',
                            //     })
                            // }
                            const err = await trigger('nominees')

                            if (err) {
                                setIsEditNomineeShareOpen(false)
                            }
                        }}
                        fullWidth
                        variant="contained"
                    >
                        Save
                    </Button>
                </ButtonContainer>
            </InputWrapper>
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
    return (
        <Stack height="100vh">
            <Stack p={2} direction="column" gap={2}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h5" fontWeight={800}>
                        Nominee Details
                    </Typography>
                    {/* {nomineeDetailsForm.watch('nominees').length > 1 && ( */}
                    <Box
                        component="img"
                        src="/assets/icons/adjustIcon.svg"
                        onClick={() => setIsEditNomineeShareOpen(true)}
                    />
                    {/* )} */}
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
                            .map(({ id }, index) => (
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
                                        : 0,
                                id: nomineeDetailsForm.watch('nominees').length,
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
