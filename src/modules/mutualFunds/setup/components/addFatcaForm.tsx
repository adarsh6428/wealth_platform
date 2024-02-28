import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Checkbox,
    Dialog,
    IconButton,
    ListItemText,
    MenuItem,
    Select,
    Stack,
    Typography,
} from '@mui/material'
import { FormProvider, useController, useFormContext } from 'react-hook-form'
import {
    ButtonContainer,
    DropDown,
    Header,
    InputWrapper,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { TFatcaRegistrationSchema } from 'src/utilities'
import {
    AddressMastersFATCA,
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
    const { isMobile } = useViewPort()
    const { customerData } = useCustomerContext()
    const fatcaRegistrationForm = useFormContext<TFatcaRegistrationSchema>()
    const {
        fieldState: { error },
    } = useController({
        name: 'taxResidenceCountry',
        control: fatcaRegistrationForm.control,
    })
    return (
        <Dialog
            fullScreen={isMobile}
            open={open}
            maxWidth="md"
            PaperProps={{
                sx: {
                    backgroundColor: 'background.default',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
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
                    <Stack
                        direction={isMobile ? 'column' : 'row'}
                        gap={isMobile ? 0 : 2}
                    >
                        <Box flex={1}>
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
                            />
                            <DropDown
                                options={fatcaCountryMasters}
                                variant="light"
                                label="Country of Birth"
                                placeholder="Enter Country of Birth"
                                name="birthCountry"
                            />
                        </Box>
                        <Box
                            flex={1}
                            sx={{
                                '.MuiFormControl-root': {
                                    width: '100%',
                                },
                            }}
                        >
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
                                                        .watch(
                                                            'taxResidenceCountry'
                                                        )
                                                        ?.map(
                                                            (country) =>
                                                                country.country
                                                        )
                                                        .indexOf(
                                                            country.value
                                                        ) > -1
                                                }
                                            />
                                            <ListItemText
                                                primary={country.label}
                                            />
                                        </MenuItem>
                                    ))}
                                </Select>
                            </InputWrapper>

                            <Stack
                                borderLeft="2px solid"
                                borderColor="common.lightgrey"
                                p={
                                    fatcaRegistrationForm?.watch(
                                        'taxResidenceCountry'
                                    )?.length === 0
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
                                                <Typography
                                                    fontSize={18}
                                                    fontWeight={800}
                                                >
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
                                                                ?.watch(
                                                                    'taxResidenceCountry'
                                                                )
                                                                ?.filter(
                                                                    (
                                                                        registeredCountry
                                                                    ) =>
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
                                            <Stack
                                                p={2}
                                                borderLeft="2px solid"
                                                borderColor="common.lightgrey"
                                            >
                                                <DropDown
                                                    sx={{
                                                        backgroundColor:
                                                            'background.paper',
                                                    }}
                                                    options={
                                                        fatcaIdentificationDocType
                                                    }
                                                    label="Identification Document Type"
                                                    name={`taxResidenceCountry.${index}.identificationDocument`}
                                                    placeholder="Select Identification Document"
                                                    onChange={(e) => {
                                                        fatcaRegistrationForm.setValue(
                                                            `taxResidenceCountry.${index}.identificationDocument`,
                                                            e.target
                                                                .value as string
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
                                                />
                                            </Stack>
                                        </Stack>
                                    ))}
                            </Stack>
                        </Box>
                        <Box
                            flex={1}
                            sx={{
                                '.MuiFormControl-root': {
                                    width: '100%',
                                },
                            }}
                        >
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
                                sx={{
                                    gap: 0.5,
                                    p: 1,
                                }}
                            />
                        </Box>
                    </Stack>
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
