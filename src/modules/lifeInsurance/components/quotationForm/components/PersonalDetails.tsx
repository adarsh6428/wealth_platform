import { Container, OutlinedInput, Stack, Typography } from '@mui/material'
import { differenceInYears } from 'date-fns'
import { useWatch } from 'react-hook-form'
import {
    DateInput,
    InputWrapper,
    RadioButtons,
    TextInput,
} from 'src/components'

const GENDER_OPTIONS = [
    { label: 'male', value: 'male' },
    { label: 'female', value: 'female' },
]
const BOOLEAN_OPTIONS = [
    { label: 'Yes', value: true },
    { label: 'No', value: false },
]

export const PersonalDetails = () => {
    const [dob, isProposerSameAsLifeAssured] = useWatch({
        name: ['dob', 'isProposerSameAsLifeAssured'],
    })

    return (
        <Container sx={{ p: 2 }}>
            <Typography variant="h5">Personal Details</Typography>
            <Stack my={2} bgcolor="background.paper" p={2} borderRadius={4}>
                <Typography variant="h6">Life Assured Details</Typography>
                <TextInput
                    label="Full Name"
                    placeholder="Enter Full Name"
                    name="txtLifeAssuredFirstName"
                />
                <RadioButtons
                    row
                    label="Gender"
                    name="chkGender"
                    options={GENDER_OPTIONS}
                />
                <DateInput label="Date of Birth" name="dob" disableFuture />
                <InputWrapper label="Age">
                    <OutlinedInput
                        name="lblLI_ENTRY_AGE"
                        readOnly
                        label="Age"
                        value={
                            dob
                                ? differenceInYears(new Date(), new Date(dob))
                                : ''
                        }
                    />
                </InputWrapper>
            </Stack>
            <Stack my={2} bgcolor="background.paper" p={2} borderRadius={4}>
                <Typography variant="h6">Proposer Details</Typography>
                <RadioButtons
                    row
                    label="Same as Life Assured"
                    name="isProposerSameAsLifeAssured"
                    options={BOOLEAN_OPTIONS}
                />
                {isProposerSameAsLifeAssured === 'false' && (
                    <>
                        <TextInput
                            label="Full Name"
                            placeholder="Enter Full Name"
                            name="txtProposerfullName"
                        />
                        <RadioButtons
                            row
                            label="Gender"
                            name="chkGenderProposer"
                            options={GENDER_OPTIONS}
                        />
                        <DateInput
                            label="Date of Birth"
                            name="txtProposerDOB"
                            disableFuture
                        />
                        <InputWrapper label="Age">
                            <OutlinedInput
                                readOnly
                                name="lblProposerAge"
                                label="Age"
                                value={
                                    dob
                                        ? differenceInYears(
                                              new Date(),
                                              new Date(dob)
                                          )
                                        : ''
                                }
                            />
                        </InputWrapper>
                    </>
                )}
            </Stack>
            <Stack my={2} bgcolor="background.paper" p={2} borderRadius={4}>
                <Typography variant="h6">Other Details</Typography>
                <RadioButtons
                    row
                    label="I am an NRI resident"
                    name="notoggleBtnNRI"
                    options={BOOLEAN_OPTIONS}
                />
            </Stack>
        </Container>
    )
}
