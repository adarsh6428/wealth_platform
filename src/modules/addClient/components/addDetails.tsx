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
import { useMemo, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    ButtonContainer,
    DropDown,
    PhoneInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useAddClientContext, useCustomerContext } from 'src/providers'
import { ESmokingStatus } from 'src/utilities'
import {
    emailPhoneBelongsToMasters,
    filterTaxStatusMasters,
    occupationCodeMasters,
} from 'src/utilities/masters'
import { SmokingStatusOption, useDetails } from '../hooks'
import { KycSummaryDetails } from './kycSummaryDetails'

export function AddDetail() {
    const [isDetailsExpanded, setsDetailsExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const { setIsAddClientOpen, clientData, isSkippingKyc, setClientData } =
        useAddClientContext()
    const { customerData } = useCustomerContext()
    const { clientDetailsForm, onUserDetailsSubmit } = useDetails()
    const navigate = useNavigate()

    const onSaveAndExit = () => {
        setIsAddClientOpen(false)
        navigate(-1)
    }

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
                                    defaultValue={ESmokingStatus.nonSmoker}
                                />
                            </Stack>
                            <Divider variant="fullWidth" />

                            <DropDown
                                placeholder="Select Occupation"
                                options={occupationCodeMasters}
                                variant="dark"
                                label="Occupation"
                                name="occupation"
                            />
                            <DropDown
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
                                    label="Phone*"
                                    name="mobileNo"
                                    placeholder="Enter phone number"
                                    type="number"
                                    variant="dark"
                                />
                                <DropDown
                                    placeholder="Select Phone Holder"
                                    variant="dark"
                                    options={emailPhoneBelongsToMasters}
                                    label="Phone No. belongs to"
                                    name="phoneNoBelongsTo"
                                />
                                <TextInput
                                    label="Email Address"
                                    fullWidth
                                    name="emailId"
                                    placeholder="Enter email address"
                                    maxLength={50}
                                />
                                <DropDown
                                    placeholder="Select Email's Holder"
                                    variant="dark"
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
