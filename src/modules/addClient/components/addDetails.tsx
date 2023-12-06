import { ExpandMore } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Divider,
    Paper,
    Stack,
    Theme,
    Typography,
    useMediaQuery,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider } from 'react-hook-form'
import {
    ButtonContainer,
    DropDown,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useAddClientContext } from 'src/providers'
import {
    emailPhoneBelongsToMasters,
    occupationCodeMasters,
    taxStatusMasters,
} from 'src/utilities/masters'
import { SmokingStatusOption, useDetails } from '../hooks'
import { KycSummaryDetails } from './kycSummaryDetails'

export function AddDetail() {
    const [isDetailsExpanded, setsDetailsExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { setIsAddClientOpen, isSkippingKyc } = useAddClientContext()
    const { clientDetailsForm, onUserDetailsSubmit } = useDetails()

    const onSaveAndExit = () => {
        setIsAddClientOpen(false)
    }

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
                                    <KycSummaryDetails />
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
                                    label="Smoking Status*"
                                    name="smokingStatus"
                                    row
                                    options={SmokingStatusOption}
                                />
                            </Stack>
                            <Divider variant="fullWidth" />

                            <DropDown
                                placeholder="Select Occupation"
                                sx={{ backgroundColor: 'background.default' }}
                                options={occupationCodeMasters}
                                label="Occupation"
                                name="occupation"
                            />
                            <DropDown
                                placeholder="Select Tax Status"
                                sx={{ backgroundColor: 'background.default' }}
                                options={taxStatusMasters}
                                label="Tax Status"
                                name="taxStatus"
                            />
                            <Divider variant="fullWidth" />

                            <Stack gap={1}>
                                <Typography variant="h5">
                                    Contact Details
                                </Typography>

                                <PhoneInput
                                    label="Phone*"
                                    name="mobileNo"
                                    placeholder="Enter phone number"
                                    type="number"
                                    variant="dark"
                                />
                                <DropDown
                                    placeholder="Select Phone Holder"
                                    sx={{
                                        backgroundColor: 'background.default',
                                    }}
                                    options={emailPhoneBelongsToMasters}
                                    label="Phone No. belongs to"
                                    name="phoneNoBelongsTo"
                                />
                                <TextInput
                                    label="Email Address"
                                    fullWidth
                                    name="emailId"
                                    placeholder="Enter email address"
                                />
                                <DropDown
                                    placeholder="Select Email's Holder"
                                    sx={{
                                        backgroundColor: 'background.default',
                                    }}
                                    options={emailPhoneBelongsToMasters}
                                    label="Email belongs to"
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
                    onClick={onUserDetailsSubmit}
                    sx={{ flex: { xs: 1, md: 'none' } }}
                    variant="contained"
                    color="info"
                >
                    Next Step
                </Button>
            </ButtonContainer>
        </Stack>
    )
}
