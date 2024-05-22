import { ExpandMore } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    CircularProgress,
    Divider,
    Paper,
    Stack,
    Theme,
    Typography,
    useMediaQuery,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    AutoCompleteInput,
    ButtonContainer,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useAddClientContext } from 'src/providers'
import { ESmokingStatus } from 'src/utilities'
import {
    emailPhoneBelongsToMasters,
    filterTaxStatusMasters,
    occupationCodeMasters,
} from 'src/utilities/masters'
import { SmokingStatusOption, useDetails } from '../hooks'
import { PersonalDetails } from './personalDetails'

export function AddDetail() {
    const [isDetailsExpanded, setsDetailsExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { clientData, isSkippingKyc } = useAddClientContext()
    const {
        clientDetailsForm,
        onUserDetailsSubmit,
        onSaveAndExit,
        isApiLoading,
    } = useDetails()

    const PANOptions = useMemo(() => {
        const panChar = clientData?.panNumber?.charAt(3) ?? ''
        const filteredOptions = filterTaxStatusMasters(panChar ?? '')
        return filteredOptions
    }, [clientData?.panNumber])

    return (
        <Stack>
            <Stack>
                <FormProvider {...clientDetailsForm}>
                    <Box
                        display="flex"
                        sx={{ flexDirection: { xs: 'column', md: 'row' } }}
                    >
                        <Stack flex={1}>
                            <Accordion
                                sx={{ backgroundColor: 'background.default' }}
                                onClick={
                                    isDesktop
                                        ? undefined
                                        : () => setsDetailsExpanded((p) => !p)
                                }
                                elevation={0}
                                expanded={isDesktop || isDetailsExpanded}
                            >
                                <AccordionSummary
                                    expandIcon={
                                        !isDesktop ? (
                                            <ExpandMore color="secondary" />
                                        ) : null
                                    }
                                >
                                    <Typography variant="h5">
                                        {!isSkippingKyc && 'Fetched'} Details
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <PersonalDetails />
                                </AccordionDetails>
                            </Accordion>
                        </Stack>

                        <Box
                            flex={1}
                            padding={2}
                            display="flex"
                            flexDirection="column"
                            gap={3}
                            component={Paper}
                        >
                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Additional Details
                                </Typography>
                                <RadioButtons
                                    label="Smoking Status *"
                                    name="smokingStatus"
                                    row
                                    options={SmokingStatusOption}
                                    defaultValue={ESmokingStatus.nonSmoker}
                                />
                            </Stack>
                            <Divider variant="fullWidth" />
                            <AutoCompleteInput
                                placeholder="Select Occupation"
                                options={occupationCodeMasters}
                                variant="dark"
                                label="Occupation *"
                                name="occupation"
                            />
                            <AutoCompleteInput
                                placeholder="Select Tax Status"
                                options={PANOptions ?? []}
                                variant="dark"
                                label="Tax Status"
                                name="taxStatus"
                            />
                            <Divider variant="fullWidth" />

                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Contact Details
                                </Typography>

                                <PhoneInput
                                    label="Phone *"
                                    name="mobileNo"
                                    placeholder="Enter phone number"
                                    variant="dark"
                                    numericOnly
                                    maxLength={10}
                                />
                                <AutoCompleteInput
                                    placeholder="Select Phone Holder"
                                    variant="dark"
                                    options={emailPhoneBelongsToMasters}
                                    label="Phone No. belongs to *"
                                    name="phoneNoBelongsTo"
                                />
                                <TextInput
                                    label="Email Address *"
                                    fullWidth
                                    name="emailId"
                                    placeholder="Enter email address"
                                    maxLength={50}
                                />
                                <AutoCompleteInput
                                    placeholder="Select Email's Holder"
                                    variant="dark"
                                    options={emailPhoneBelongsToMasters}
                                    label="Email belongs to *"
                                    name="emailBelongsTo"
                                />
                            </Stack>
                        </Box>
                    </Box>
                </FormProvider>
            </Stack>
            <ButtonContainer>
                <Button
                    onClick={() => onSaveAndExit()}
                    sx={{ flex: { xs: 1, md: 'none' } }}
                    variant="outlined"
                    color="secondary"
                >
                    Save and Exit
                </Button>
                <Button
                    onClick={() => onUserDetailsSubmit('next')}
                    sx={{ flex: { xs: 1, md: 'none' } }}
                    variant="contained"
                    color="info"
                >
                    {isApiLoading ? (
                        <CircularProgress size={20} color="secondary" />
                    ) : (
                        'Next Step'
                    )}
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
