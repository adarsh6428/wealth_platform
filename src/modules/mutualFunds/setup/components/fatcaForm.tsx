import {
    Box,
    Button,
    IconButton,
    ListItemText,
    MenuItem,
    Select,
    Stack,
    Typography,
} from '@mui/material'
import { FormProvider, useController } from 'react-hook-form'
import {
    ButtonContainer,
    DropDown,
    InputWrapper,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useFatcaRegistration } from '..'

export const countryOptions = [
    { label: 'India', value: 'india' },
    { label: 'USA', value: 'usa' },
]

const indianIdentificationDocumentOptions = [
    { label: 'Aadhaar Card', value: 'aadhaarCard' },
    { label: 'PAN Card', value: 'panCard' },
    { label: 'Voter ID', value: 'voterId' },
    { label: 'Driving License', value: 'drivingLicense' },
    { label: 'Passport', value: 'passport' },
]

const usIdentificationDocumentOptions = [
    { label: 'SSN', value: 'ssn' },
    { label: 'ITIN', value: 'itin' },
    { label: 'EIN', value: 'ein' },
    { label: 'Driving License', value: 'drivingLicense' },
    { label: 'Passport', value: 'passport' },
]

const incomeSource = [
    { label: 'Salary', value: 'salary' },
    { label: 'Business', value: 'business' },
    { label: 'Agriculture', value: 'agriculture' },
    { label: 'Others', value: 'others' },
]
const incomeSlab = [
    { label: 'Less than 1 Lakh', value: 'lessThan1Lakh' },
    { label: '1 Lakh to 5 Lakh', value: '1LakhTo5Lakh' },
    { label: '5 Lakh to 10 Lakh', value: '5LakhTo10Lakh' },
    { label: '10 Lakh to 25 Lakh', value: '10LakhTo25Lakh' },
    { label: '25 Lakh to 50 Lakh', value: '25LakhTo50Lakh' },
    { label: '50 Lakh to 1 Crore', value: '50LakhTo1Crore' },
    { label: 'More than 1 Crore', value: 'moreThan1Crore' },
]
const politicalExposure = [
    { label: 'Not Politically Exposed ', value: 'no' },
    { label: 'Politically Exposed', value: 'yes' },
    {
        label: 'Relative Of A Politically Exposed Person',
        value: 'somewhat-yes',
    },
]

export const FatcaRegistration = () => {
    const { fatcaRegistrationForm, handleNext } = useFatcaRegistration()
    const {
        fieldState: { error },
    } = useController({
        name: 'taxResidenceCountry',
        control: fatcaRegistrationForm.control,
    })
    return (
        <Stack>
            <Stack p={2} height="100%">
                <FormProvider {...fatcaRegistrationForm}>
                    <DropDown
                        label="Address Type"
                        name="addressType"
                        sx={{ backgroundColor: 'background.paper' }}
                        options={[
                            { label: 'Communication', value: 'communication' },
                            { label: 'Permanent', value: 'permanent' },
                        ]}
                    />
                    <TextInput
                        variant="light"
                        label="Place of Birth"
                        placeholder="Enter Place of Birth"
                        name="birthPlace"
                    />
                    <TextInput
                        variant="light"
                        label="Country of Birth"
                        placeholder="Enter Country of Birth"
                        name="birthCountry"
                    />
                    <InputWrapper
                        label="Tax Residence Country"
                        error={!!error}
                        helperText={error?.message}
                    >
                        <Select
                            multiple
                            sx={{
                                backgroundColor: 'background.paper',
                            }}
                            value={fatcaRegistrationForm.watch(
                                'taxResidenceCountry'
                            )}
                            renderValue={(selected: string[]) =>
                                countryOptions
                                    .filter((opt) =>
                                        selected.includes(opt.value)
                                    )
                                    .map((opt) => opt.label)
                                    .join(', ')
                            }
                            onChange={(event) => {
                                const {
                                    target: { value },
                                } = event

                                fatcaRegistrationForm.setValue(
                                    'taxResidenceCountry',
                                    value as string[]
                                )
                            }}
                        >
                            {countryOptions.map((country) => (
                                <MenuItem
                                    key={country.value}
                                    value={country.value}
                                >
                                    <ListItemText primary={country?.label} />
                                </MenuItem>
                            ))}
                        </Select>
                    </InputWrapper>
                    <Stack
                        borderLeft="2px solid"
                        p={
                            fatcaRegistrationForm.watch('taxResidenceCountry')
                                .length === 0
                                ? 0
                                : 2
                        }
                    >
                        {fatcaRegistrationForm
                            .watch('taxResidenceCountry')
                            .includes('india') && (
                            <>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Typography fontSize={18} fontWeight={800}>
                                        India
                                    </Typography>
                                    <IconButton
                                        onClick={() => {
                                            fatcaRegistrationForm.setValue(
                                                'taxResidenceCountry',
                                                fatcaRegistrationForm
                                                    .watch(
                                                        'taxResidenceCountry'
                                                    )
                                                    .filter(
                                                        (country) =>
                                                            country !== 'india'
                                                    )
                                            )
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src="/assets/icons/deleteIcon.svg"
                                        />
                                    </IconButton>
                                </Stack>
                                <Stack p={2} borderLeft="2px solid">
                                    <DropDown
                                        sx={{
                                            backgroundColor: 'background.paper',
                                        }}
                                        options={
                                            indianIdentificationDocumentOptions
                                        }
                                        label="Identification Document Type"
                                        name="indianRegistration.identificationDocument"
                                    />
                                    <TextInput
                                        variant="light"
                                        label="Identification Number"
                                        placeholder="Enter Identification Number"
                                        name="indianRegistration.identificationNumber"
                                    />
                                </Stack>
                            </>
                        )}
                        {fatcaRegistrationForm
                            .watch('taxResidenceCountry')
                            .includes('usa') && (
                            <>
                                <Stack
                                    pt={2}
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Typography fontSize={18} fontWeight={800}>
                                        United States
                                    </Typography>
                                    <IconButton
                                        onClick={() => {
                                            fatcaRegistrationForm.setValue(
                                                'taxResidenceCountry',
                                                fatcaRegistrationForm
                                                    .watch(
                                                        'taxResidenceCountry'
                                                    )
                                                    .filter(
                                                        (country) =>
                                                            country !== 'usa'
                                                    )
                                            )
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src="/assets/icons/deleteIcon.svg"
                                        />
                                    </IconButton>
                                </Stack>
                                <Stack p={2} borderLeft="2px solid ">
                                    <DropDown
                                        sx={{
                                            backgroundColor: 'background.paper',
                                        }}
                                        options={
                                            usIdentificationDocumentOptions
                                        }
                                        label="Identification Document Type"
                                        name="usRegistration.identificationDocument"
                                    />
                                    <TextInput
                                        variant="light"
                                        label="Identification Number"
                                        placeholder="Enter Identification Number"
                                        name="usRegistration.identificationNumber"
                                    />
                                </Stack>
                            </>
                        )}
                    </Stack>
                    <DropDown
                        sx={{ backgroundColor: 'background.paper' }}
                        label="Source Of Wealth"
                        name="incomeSource"
                        options={incomeSource}
                    />
                    <DropDown
                        sx={{ backgroundColor: 'background.paper' }}
                        label="Income Slab"
                        name="incomeSlab"
                        options={incomeSlab}
                    />
                    <RadioButtons
                        options={politicalExposure}
                        name="politicalExposure"
                        label="Political Exposure"
                        variant="light"
                        divider
                        sx={{ gap: 0.5 }}
                    />
                </FormProvider>
            </Stack>
            <ButtonContainer>
                <Button fullWidth variant="outlined" color="secondary">
                    Save and Exit
                </Button>
                <Button fullWidth variant="contained" onClick={handleNext}>
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
