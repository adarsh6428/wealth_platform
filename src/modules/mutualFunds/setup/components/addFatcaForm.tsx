import {
    Box,
    Checkbox,
    IconButton,
    ListItemText,
    MenuItem,
    Select,
    Stack,
    Typography,
} from '@mui/material'
import { FormProvider, UseFormReturn, useController } from 'react-hook-form'
import { DropDown, InputWrapper, RadioButtons, TextInput } from 'src/components'
import {
    communicationModeMasters,
    fatcaCountryMasters,
    fatcaDividendPreferenceMasters,
    fatcaIdentificationDocType,
    incomeSlabMasters,
    sourceOfIncome,
} from 'src/utilities/masters'

const politicalExposure = [
    { label: 'Not Politically Exposed ', value: 'N' },
    { label: 'Politically Exposed', value: 'Y' },
    {
        label: 'Relative Of A Politically Exposed Person',
        value: 'R',
    },
]

interface IFatcaFormProps {
    fatcaRegistrationForm: UseFormReturn<
        {
            preferredCommunicationMode?: string | null | undefined
            dividendPayout?: string | null | undefined
            addressType: string
            birthPlace: string
            birthCountry: string
            taxResidenceCountry: {
                country: string
                identificationDocument: string
                identificationNumber: string
            }[]
            incomeSlab: string
            incomeSource: string
            politicalExposure: string
        },
        undefined
    >
}
export const AddFatcaForm = ({ fatcaRegistrationForm }: IFatcaFormProps) => {
    const {
        fieldState: { error },
    } = useController({
        name: 'taxResidenceCountry',
        control: fatcaRegistrationForm.control,
    })
    return (
        <FormProvider {...fatcaRegistrationForm}>
            <DropDown
                label="Address Type"
                name="addressType"
                variant="light"
                options={[
                    { label: 'Communication', value: '0' },
                    { label: 'Permanent', value: '1' },
                ]}
                placeholder="Enter Address Type"
            />
            <TextInput
                variant="light"
                label="Place of Birth"
                placeholder="Enter Place of Birth"
                name="birthPlace"
            />
            <DropDown
                options={fatcaCountryMasters}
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
                    value={fatcaRegistrationForm
                        .watch('taxResidenceCountry')
                        ?.map((country) => country.country)}
                    renderValue={(selected: string[]) =>
                        fatcaCountryMasters
                            .filter((opt) => selected.includes(opt.value))
                            .map((opt) => opt.label)
                            .join(', ')
                    }
                    onChange={(event) => {
                        const {
                            target: { value },
                        } = event
                        if (value.length > 4) {
                            return
                        }

                        if (Array.isArray(value)) {
                            fatcaRegistrationForm.setValue(
                                'taxResidenceCountry',
                                value?.map((country) => ({
                                    country,
                                    identificationDocument: '',
                                    identificationNumber: '',
                                }))
                            )
                        }
                    }}
                >
                    {fatcaCountryMasters.map((country) => (
                        <MenuItem key={country.value} value={country.value}>
                            <Checkbox
                                checked={
                                    fatcaRegistrationForm
                                        .watch('taxResidenceCountry')
                                        ?.map((country) => country.country)
                                        .indexOf(country.value) > -1
                                }
                            />
                            <ListItemText primary={country.label} />
                        </MenuItem>
                    ))}
                </Select>
            </InputWrapper>
            <Stack
                borderLeft="2px solid"
                p={
                    fatcaRegistrationForm?.watch('taxResidenceCountry')
                        ?.length === 0
                        ? 0
                        : 2
                }
            >
                {fatcaRegistrationForm
                    ?.watch('taxResidenceCountry')
                    ?.map((country, index) => (
                        <Stack key={country.country}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography fontSize={18} fontWeight={800}>
                                    {
                                        fatcaCountryMasters.find(
                                            (masterCountry) =>
                                                masterCountry.value ===
                                                country.country
                                        )?.label
                                    }
                                </Typography>
                                <IconButton
                                    onClick={() => {
                                        fatcaRegistrationForm.setValue(
                                            'taxResidenceCountry',
                                            fatcaRegistrationForm
                                                ?.watch('taxResidenceCountry')
                                                ?.filter(
                                                    (registeredCountry) =>
                                                        country.country !==
                                                        registeredCountry.country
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
                                    options={fatcaIdentificationDocType}
                                    label="Identification Document Type"
                                    name={`taxResidenceCountry.${index}.identificationDocument`}
                                    placeholder="Select Identification Document"
                                />
                                <TextInput
                                    variant="light"
                                    label="Identification Number"
                                    placeholder="Enter Identification Number"
                                    name={`taxResidenceCountry.${index}.identificationNumber`}
                                />
                            </Stack>
                        </Stack>
                    ))}
            </Stack>
            <DropDown
                variant="light"
                label="Source Of Wealth"
                name="incomeSource"
                options={sourceOfIncome}
                placeholder="Select Source of Wealth"
            />
            <DropDown
                label="Income Slab"
                name="incomeSlab"
                options={incomeSlabMasters}
                placeholder="Select Income Slab"
                variant="light"
            />
            <RadioButtons
                options={politicalExposure}
                name="politicalExposure"
                label="Political Exposure"
                variant="light"
                divider
                sx={{ gap: 0.5, p: 1 }}
            />
            <Typography mt={2} variant="h5" fontWeight={800}>
                Other Preferences
            </Typography>
            <RadioButtons
                options={communicationModeMasters}
                name="preferredCommunicationMode"
                label="Communication Method Preference"
                variant="light"
                divider
                sx={{ gap: 0.5, p: 1 }}
            />
            <RadioButtons
                options={fatcaDividendPreferenceMasters}
                name="dividendPayout"
                label="Dividend Pay Preference"
                variant="light"
                divider
                sx={{ gap: 0.5, p: 1 }}
            />
        </FormProvider>
    )
}
