import {
    Box,
    Button,
    Card,
    CircularProgress,
    FormHelperText,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { startOfDay, subYears } from 'date-fns'
import { FormProvider, useController } from 'react-hook-form'
import {
    ButtonContainer,
    DateInput,
    DropDown,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { makeBase64 } from 'src/utilities'
import {
    countryMasters,
    emailPhoneBelongsToMasters,
    minorTaxStatusMasters,
    occupationCodeMasters,
} from 'src/utilities/masters'
import { useMinorDetailsAndDocs } from '..'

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
    // {
    //     label: 'Other',
    //     value: 'o',
    // },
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
    setIsAddingForMinor,
}: {
    setIsAddingForMinor: React.Dispatch<React.SetStateAction<boolean>>
}) => {
    const {
        minorAccountDetailsForm,
        handleMinorDetailsSubmit,
        addMinorCustomer,
        setDocument,
    } = useMinorDetailsAndDocs()

    const {
        fieldState: { error },
    } = useController({
        name: 'document',
        control: minorAccountDetailsForm.control,
    })

    const minDate = subYears(new Date(), 18)
    const formattedMinDate = startOfDay(minDate)

    return (
        <Stack>
            <FormProvider {...minorAccountDetailsForm}>
                <Stack direction="column" p={2}>
                    <TextInput
                        name="name"
                        label="Name"
                        variant="light"
                        placeholder="Enter Name"
                    />
                    <DropDown
                        label="Relationship with you"
                        name="relationship"
                        options={relationshipOptions}
                        placeholder="Select Relationship with user"
                    />
                    <TextInput
                        name="panCardNumber"
                        label="PAN Card Number"
                        variant="light"
                        maxLength={10}
                        uppercaseOnly
                        placeholder="Enter PAN Card Number"
                    />
                    <DropDown
                        label="Gender"
                        name="gender"
                        options={genderOptions}
                        placeholder="Select Gender"
                    />
                    <DateInput
                        variant="light"
                        name="dob"
                        label="Date of Birth"
                        disableFuture
                        minDate={formattedMinDate}
                    />
                    <PhoneInput
                        name="phoneNo"
                        label="Phone Number"
                        numericOnly
                        maxLength={10}
                    />
                    <DropDown
                        label="Phone Number belongs to"
                        name="phoneNoBelongsTo"
                        options={emailPhoneBelongsToMasters}
                        placeholder="Select Phone Holder"
                    />
                    <TextInput
                        name="email"
                        label="Email"
                        variant="light"
                        placeholder="Enter Email"
                        maxLength={50}
                    />
                    <DropDown
                        label="Email belongs to"
                        name="emailBelongsTo"
                        options={emailPhoneBelongsToMasters}
                        placeholder="Select Email Holder"
                    />
                    <DropDown
                        label="Country of Residence"
                        name="country"
                        options={countryMasters}
                        placeholder="Select Country of Residence"
                    />
                    <DropDown
                        options={occupationCodeMasters}
                        label="Occupation"
                        name="occupation"
                        placeholder="Select Occupation"
                    />
                    <DropDown
                        placeholder="Select Tax Status"
                        options={minorTaxStatusMasters}
                        label="Tax Status"
                        name="taxStatus"
                        variant="light"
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
                                    setDocument(base64File)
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
                <Button
                    onClick={() => setIsAddingForMinor(false)}
                    variant="outlined"
                    fullWidth
                >
                    Continue Later
                </Button>
                <Button
                    onClick={handleMinorDetailsSubmit}
                    variant="contained"
                    fullWidth
                >
                    {addMinorCustomer.isLoading ? (
                        <CircularProgress color="secondary" size={20} />
                    ) : (
                        ' Next Step'
                    )}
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
