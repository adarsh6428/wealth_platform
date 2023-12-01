import {
    Box,
    Button,
    Card,
    FormHelperText,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { FormProvider, useController } from 'react-hook-form'
import {
    ButtonContainer,
    DateInput,
    DropDown,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { EMinorAccountSetupSteps } from 'src/providers'
import { IMinorClientDetails, Nullable, makeBase64 } from 'src/utilities'
import { countryOptions, useMinorDetailsAndDocs } from '..'

const relationshipOptions = [
    {
        label: 'Father',
        value: 'Father',
    },
    {
        label: 'Mother',
        value: 'Mother',
    },
    {
        label: 'Guardian',
        value: 'Guardian',
    },
    {
        label: 'Other',
        value: 'Other',
    },
]
const genderOptions = [
    {
        label: 'Male',
        value: 'm',
    },
    {
        label: 'Female',
        value: 'f',
    },
    {
        label: 'Transgender',
        value: 't',
    },
    {
        label: 'Other',
        value: 'o',
    },
]

const documentTypeOptions = [
    {
        label: 'Birth certificate of the minor',
        value: 'Birth Certificate',
    },
    {
        label: 'School leaving certificate / Mark sheet issued by Higher Secondary Board of respective states, ICSE, CBSE etc.',
        value: 'School Leaving Certificate',
    },
    {
        label: 'Passport of the minor',
        value: 'Passport',
    },
    {
        label: 'Any other suitable proof evidencing the date of birth of the minor.',
        value: 'Other',
    },
]

export const MinorDetailsAndDocs = ({
    setActiveStep,
    setMinorDetails,
}: {
    setActiveStep: (step: EMinorAccountSetupSteps) => void
    setMinorDetails: React.Dispatch<
        React.SetStateAction<Nullable<IMinorClientDetails>>
    >
}) => {
    const { minorAccountDetailsForm, handleMinorDetailsSubmit } =
        useMinorDetailsAndDocs({ setActiveStep, setMinorDetails })

    const {
        fieldState: { error },
    } = useController({
        name: 'document',
        control: minorAccountDetailsForm.control,
    })
    return (
        <Stack>
            <FormProvider {...minorAccountDetailsForm}>
                <Stack direction="column" p={2}>
                    <TextInput name="name" label="Name" variant="light" />
                    <DropDown
                        label="Relationship with you"
                        name="relationship"
                        options={relationshipOptions}
                    />
                    <TextInput
                        name="panCardNumber"
                        label="PAN Card Number"
                        variant="light"
                        maxLength={10}
                    />
                    <DropDown
                        label="Gender"
                        name="gender"
                        options={genderOptions}
                    />
                    <DateInput
                        variant="light"
                        name="dob"
                        label="Date of Birth"
                        disableFuture
                    />
                    <PhoneInput
                        type="number"
                        name="phoneNo"
                        label="Phone Number"
                    />
                    <DropDown
                        label="Phone Number belongs to"
                        name="phoneNoBelongsTo"
                        options={relationshipOptions}
                    />
                    <TextInput name="email" label="Email" variant="light" />
                    <DropDown
                        label="Email belongs to"
                        name="emailBelongsTo"
                        options={relationshipOptions}
                    />
                    <DropDown
                        label="Country of Residence"
                        name="country"
                        options={countryOptions}
                    />
                    <RadioButtons
                        label="Document Type"
                        options={documentTypeOptions}
                        variant="light"
                        name="docType"
                        divider
                        sx={{
                            gap: 1,
                            p: 1,
                        }}
                    />
                    <Typography variant="body2" lineHeight={2} pt={2}>
                        An attested copy of the selected document attested by a
                        Notary Public or a Judicial Magistrate First Class
                        (JMFC) or a Gazetted Officer is required.
                    </Typography>

                    <Card
                        component="label"
                        htmlFor="upload-docs"
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            minHeight: 200,
                            gap: 1,
                            mt: 2,
                        }}
                    >
                        <VisuallyHiddenInput
                            id="upload-docs"
                            type="file"
                            accept="image/*"
                            disabled={
                                !!minorAccountDetailsForm?.watch('document')
                            }
                            {...minorAccountDetailsForm.register('document')}
                            onChange={async (
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                                if (e.target.files && e.target.files[0]) {
                                    const base64File = await makeBase64(
                                        e.target.files[0]
                                    )
                                    minorAccountDetailsForm.setValue(
                                        'document',
                                        base64File
                                    )
                                }
                            }}
                        />

                        <Box
                            component="img"
                            src="/assets/icons/backupIcon.svg"
                        />
                        <Typography variant="body1">
                            {minorAccountDetailsForm?.watch('document')
                                ? 'Uploaded'
                                : 'Drag & Drop / Click to Upload'}
                        </Typography>
                    </Card>
                    <FormHelperText error={!!error}>
                        {error?.message}
                    </FormHelperText>
                </Stack>
            </FormProvider>
            <ButtonContainer>
                <Button variant="outlined" fullWidth>
                    Save and Exit
                </Button>
                <Button
                    onClick={handleMinorDetailsSubmit}
                    variant="contained"
                    fullWidth
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
})
