import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Checkbox,
    Dialog,
    IconButton,
    ListItemText,
    MenuItem,
    Stack,
    Typography,
} from '@mui/material'
import { FormProvider, useFormContext } from 'react-hook-form'
import {
    AutoCompleteInput,
    ButtonContainer,
    DropDown,
    Header,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { TFatcaRegistrationSchema } from 'src/utilities'
import {
    AddressMastersFATCA,
    communicationModeMasters,
    fatcaCountryById,
    fatcaCountryMasters,
    fatcaDividendPreferenceMasters,
    fatcaIdentificationById,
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
    open: boolean
    isLoading: boolean
    onClose: () => void
    handlePostFatca: (
        e?: React.BaseSyntheticEvent<object> | undefined
    ) => Promise<void>
    customerName: string
}
export const AddFatcaFormDialog = ({
    open,
    isLoading,
    onClose,
    handlePostFatca,
    customerName,
}: IFatcaFormProps) => {
    const { customerData } = useCustomerContext()
    const fatcaRegistrationForm = useFormContext<TFatcaRegistrationSchema>()
    const { isDesktop } = useViewPort()

    return (
        <Dialog
            fullScreen
            open={open}
            PaperProps={{
                sx: {
                    backgroundColor: 'background.default',
                    maxWidth: isDesktop ? '1200px' : 'inherit',
                },
            }}
        >
            <Header
                disableBack
                options={{
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => {
                            onClose()
                        },
                    },
                    text: {
                        title: `${customerName}'s FATCA Declaration`,
                        subtitle: customerData?.fullName,
                    },
                }}
            />
            <Stack p={2}>
                <FormProvider {...fatcaRegistrationForm}>
                    <DropDown
                        label="Address Type"
                        name="addressType"
                        variant="light"
                        options={AddressMastersFATCA}
                        placeholder="Enter Address Type"
                    />
                    <TextInput
                        variant="light"
                        label="Place of Birth"
                        placeholder="Enter Place of Birth"
                        name="birthPlace"
                        alphabetsnospaceOnly
                    />
                    <AutoCompleteInput
                        options={fatcaCountryMasters}
                        variant="light"
                        label="Country of Birth"
                        placeholder="Enter Country of Birth"
                        name="birthCountry"
                    />
                    <AutoCompleteInput
                        multiple
                        limitTags={2}
                        name="taxResidenceCountry"
                        label="Tax Residence Country"
                        options={fatcaCountryMasters}
                        placeholder="Tax Residence Country"
                        variant="light"
                        getOptionDisabled={(option) =>
                            fatcaRegistrationForm?.watch('taxResidenceCountry')
                                ?.length > 4 &&
                            !fatcaRegistrationForm
                                .watch('taxResidenceCountry')
                                ?.map((country) => country.country)
                                .includes(option)
                        }
                        value={fatcaRegistrationForm
                            .watch('taxResidenceCountry')
                            ?.map((country) => country.country)}
                        onChange={(e, value) => {
                            if (Array.isArray(value)) {
                                fatcaRegistrationForm.setValue(
                                    'taxResidenceCountry',
                                    value?.map((country) => ({
                                        country,
                                        identificationDocument:
                                            fatcaRegistrationForm
                                                ?.getValues(
                                                    'taxResidenceCountry'
                                                )
                                                ?.find(
                                                    (taxResidence) =>
                                                        taxResidence.country ===
                                                        country
                                                )?.identificationDocument ?? '',
                                        identificationNumber:
                                            fatcaRegistrationForm
                                                ?.getValues(
                                                    'taxResidenceCountry'
                                                )
                                                ?.find(
                                                    (taxResidence) =>
                                                        taxResidence.country ===
                                                        country
                                                )?.identificationNumber ?? '',
                                    }))
                                )
                            }
                        }}
                        renderOption={(props, option, { selected }) => (
                            <MenuItem {...props} value={option}>
                                <Checkbox checked={selected} />
                                <ListItemText
                                    primary={fatcaCountryById[option]}
                                />
                            </MenuItem>
                        )}
                    />

                    {/* <InputWrapper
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
                                <MenuItem
                                    key={country.value}
                                    value={country.value}
                                >
                                    <Checkbox
                                        checked={
                                            fatcaRegistrationForm
                                                .watch('taxResidenceCountry')
                                                ?.map(
                                                    (country) => country.country
                                                )
                                                .indexOf(country.value) > -1
                                        }
                                    />
                                    <ListItemText primary={country.label} />
                                </MenuItem>
                            ))}
                        </Select>
                    </InputWrapper> */}
                    <Stack
                        borderLeft="2px solid"
                        borderColor="common.lightgrey"
                        p={
                            fatcaRegistrationForm?.watch('taxResidenceCountry')
                                ?.length === 0
                                ? 0
                                : 2
                        }
                    >
                        {fatcaRegistrationForm
                            ?.watch('taxResidenceCountry')
                            ?.map((taxResidence, index) => (
                                <Stack key={taxResidence.country}>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            fontSize={18}
                                            fontWeight={800}
                                        >
                                            {
                                                fatcaCountryMasters.find(
                                                    (masterCountry) =>
                                                        masterCountry.value ===
                                                        taxResidence.country
                                                )?.label
                                            }
                                        </Typography>
                                        <IconButton
                                            onClick={() => {
                                                fatcaRegistrationForm.setValue(
                                                    'taxResidenceCountry',
                                                    fatcaRegistrationForm
                                                        ?.watch(
                                                            'taxResidenceCountry'
                                                        )
                                                        ?.filter(
                                                            (
                                                                registeredCountry
                                                            ) =>
                                                                taxResidence.country !==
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
                                    <Stack
                                        p={2}
                                        borderLeft="2px solid"
                                        borderColor="common.lightgrey"
                                    >
                                        <AutoCompleteInput
                                            variant="light"
                                            options={fatcaIdentificationDocType}
                                            label="Identification Document Type"
                                            name={`taxResidenceCountry.${index}.identificationDocument`}
                                            placeholder="Select Identification Document"
                                            onChange={(e, value) => {
                                                fatcaRegistrationForm.setValue(
                                                    `taxResidenceCountry.${index}.identificationDocument`,
                                                    value as string
                                                )
                                                fatcaRegistrationForm.trigger(
                                                    `taxResidenceCountry.${index}.identificationNumber`
                                                )
                                            }}
                                        />
                                        <TextInput
                                            variant="light"
                                            label="Identification Number"
                                            placeholder="Enter Identification Number"
                                            name={`taxResidenceCountry.${index}.identificationNumber`}
                                            uppercaseOnly={
                                                fatcaRegistrationForm.watch(
                                                    `taxResidenceCountry.${index}.identificationDocument`
                                                ) ===
                                                fatcaIdentificationById.C?.value
                                            }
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
            </Stack>
            <ButtonContainer>
                <LoadingButton
                    fullWidth
                    variant="contained"
                    onClick={handlePostFatca}
                    loading={isLoading}
                >
                    Save Progress
                </LoadingButton>
            </ButtonContainer>
        </Dialog>
    )
}
