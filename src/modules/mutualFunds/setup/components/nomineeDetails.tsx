import { NavigateNext } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    DateInput,
    DropDown,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useNomineeDetails } from '..'

const relationshipOptions = [
    { label: 'Mother', value: 'mother' },
    { label: 'Father', value: 'father' },
    { label: 'Son', value: 'son' },
    { label: 'Daughter', value: 'daughter' },
    { label: 'Husband', value: 'husband' },
    { label: 'Wife', value: 'wife' },
    { label: 'Brother', value: 'brother' },
    { label: 'Sister', value: 'sister' },
]
const authenticationMode = [
    { label: 'Wet Signature', value: 'wet-signature' },
    { label: 'eSign', value: 'esign' },
    { label: 'OTP Authentication', value: 'otp' },
]
export const NomineeDetails = () => {
    const { handleNext, nomineeDetailsForm } = useNomineeDetails()
    const [isNomineeDetailsExpanded, setIsNomineeDetailsExpanded] = useState([
        false,
        false,
        false,
        false,
    ])

    return (
        <Stack height="100vh">
            <Stack p={2} direction="column" gap={2}>
                <Typography variant="h5" fontWeight={800}>
                    Nominee Details
                </Typography>
                <FormProvider {...nomineeDetailsForm}>
                    {nomineeDetailsForm.watch('nominees').map((item, index) => (
                        <Card
                            key={item.pan}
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
                                <Typography fontSize={18} fontWeight={800}>
                                    {nomineeDetailsForm?.watch(
                                        `nominees.${index}.name`
                                    )
                                        ? `${nomineeDetailsForm?.watch(
                                              `nominees.${index}.name`
                                          )}`
                                        : `Nominee ${index + 1}`}
                                </Typography>
                                {nomineeDetailsForm.watch(
                                    `nominees.${index}.name`
                                ) && (
                                    <IconButton
                                        sx={{ p: 0 }}
                                        onClick={() => {
                                            nomineeDetailsForm.setValue(
                                                'nominees',
                                                nomineeDetailsForm
                                                    .getValues('nominees')
                                                    .filter(
                                                        (_, i) => i !== index
                                                    )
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
                            {nomineeDetailsForm.watch(
                                `nominees.${index}.relation`
                            ) && (
                                <Stack direction="column">
                                    <Typography variant="body2">
                                        {nomineeDetailsForm?.watch(
                                            `nominees.${index}.relation`
                                        )}
                                    </Typography>
                                    <Typography variant="body2">
                                        100% share
                                    </Typography>
                                </Stack>
                            )}
                            <Collapse in={isNomineeDetailsExpanded[index]}>
                                <Stack>
                                    <TextInput
                                        placeholder="Enter Nominee Name"
                                        name={`nominees[${index}].name`}
                                        label="Nominee Name"
                                    />
                                    <DropDown
                                        fullWidth
                                        name={`nominees[${index}].relation`}
                                        options={relationshipOptions}
                                        label="Relationship With User"
                                    />
                                    <DateInput
                                        placeholder="Enter Date of birth"
                                        label="Date of birth"
                                        name={`nominees[${index}].dob`}
                                    />
                                    <TextInput
                                        label="PAN"
                                        placeholder="Enter PAN"
                                        name={`nominees[${index}].pan`}
                                    />
                                    <RadioButtons
                                        sx={{
                                            gap: 0.5,
                                            backgroundColor:
                                                'background.default',
                                        }}
                                        divider
                                        variant="light"
                                        options={authenticationMode}
                                        label="Nominee Authentication Mode"
                                        name={`nominees[${index}.authenticationMode]`}
                                    />
                                    <TextInput
                                        label="LEI Number"
                                        placeholder="Enter LEI Number"
                                        name={`nominees[${index}].leiNumber`}
                                    />

                                    <DateInput
                                        label="LEI Validity"
                                        placeholder="Enter LEI Validity"
                                        name={`nominees[${index}].leiValidity`}
                                    />
                                    <Button
                                        sx={{ mt: 2 }}
                                        variant="contained"
                                        fullWidth
                                        onClick={async () => {
                                            // const error =
                                            //     await nomineeDetailsForm.trigger(
                                            //         `nominees.${index}`
                                            //     )
                                            setIsNomineeDetailsExpanded((p) => {
                                                const newExpanded = [...p]
                                                newExpanded[index] = false
                                                return newExpanded
                                            })
                                            // if (!error) {
                                            // }
                                        }}
                                    >
                                        Save
                                    </Button>
                                </Stack>
                            </Collapse>
                            {!isNomineeDetailsExpanded[index] && (
                                <Stack
                                    onClick={() => {
                                        setIsNomineeDetailsExpanded((p) => {
                                            const newExpanded = [...p]
                                            newExpanded[index] = true
                                            return newExpanded
                                        })
                                    }}
                                >
                                    <Divider />
                                    <Stack
                                        direction="row"
                                        gap={2}
                                        alignItems="center"
                                    >
                                        <Typography variant="overline">
                                            ADD NOMINEE DETAILS
                                        </Typography>
                                        <NavigateNext />
                                    </Stack>
                                </Stack>
                            )}
                        </Card>
                    ))}
                </FormProvider>
                <Button
                    variant="text"
                    color="secondary"
                    disabled={
                        nomineeDetailsForm.getValues('nominees').length > 3
                    }
                    onClick={() => {
                        nomineeDetailsForm.setValue('nominees', [
                            ...nomineeDetailsForm.getValues('nominees'),
                            {
                                name: '',
                                relation: '',
                                dob: new Date(),
                                pan: '',
                                authenticationMode: '',
                                leiNumber: '',
                                leiValidity: new Date(),
                            },
                        ])
                    }}
                    sx={{
                        border: '1px dashed',
                        // backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='white' stroke-width='1' stroke-dasharray='30%2c 25' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
                        borderRadius: 0,
                        p: 1,
                    }}
                >
                    ADD ANOTHER NOMINEE
                </Button>
                <Typography variant="body2" textAlign="center">
                    Up to 3 nominees can be added
                </Typography>
            </Stack>
            <ButtonContainer>
                <Button fullWidth variant="outlined" color="secondary">
                    Save and Exit
                </Button>
                <Button onClick={handleNext} fullWidth variant="contained">
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
