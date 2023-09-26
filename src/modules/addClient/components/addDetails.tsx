import { ExpandMore } from '@mui/icons-material'
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Button,
    Divider,
    OutlinedInput,
    Paper,
    Stack,
    Theme,
    Typography,
    styled,
    useMediaQuery,
} from '@mui/material'
import { useState } from 'react'
import { CurrencyInput, InputWrapper, RadioButtons } from 'src/components'
import { EAddClientSteps } from '..'
import { SmokingStatusOption, useDetails } from '../hooks'

export function AddDetail({
    setActiveStep,
}: {
    setActiveStep: React.Dispatch<EAddClientSteps>
}) {
    const { form, handleSubmit, onAddDetailsSubmit } = useDetails({
        setActiveStep,
    })
    const { register } = form
    const [isDetailsExpanded, setsDetailsExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    // console.log(getValues())
    return (
        <StyleContainer>
            <Stack className="detail-container">
                <Accordion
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
                            !isDesktop ? <ExpandMore color="secondary" /> : null
                        }
                    >
                        <Typography variant="h5">Fetched Details</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>
                            Lorem ipsum dolor sit amet consectetur, adipisicing
                            elit. Saepe eveniet sit earum. Cupiditate quam
                            dolorem consequuntur debitis laboriosam voluptatibus
                            aperiam. Accusantium provident excepturi nemo neque
                            fuga laudantium tempora natus non delectus
                            repellendus expedita explicabo, soluta sequi unde
                            omnis fugit
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            </Stack>
            <Stack className="form-container">
                <Paper component="form">
                    <Stack>
                        <Typography variant="h5">Additional Details</Typography>
                        <InputWrapper label="Smoking Status">
                            <RadioButtons
                                row
                                {...register('smokingStatus')}
                                options={SmokingStatusOption}
                            />
                        </InputWrapper>
                    </Stack>
                    <Divider variant="fullWidth" />
                    <Stack>
                        <Typography variant="h5">Contact Details</Typography>
                        <InputWrapper label="Phone*">
                            <OutlinedInput
                                placeholder="Enter Phone Number"
                                {...register('phone')}
                            />
                        </InputWrapper>
                        <InputWrapper label="Email Address">
                            <OutlinedInput
                                placeholder="Enter Email Address"
                                {...register('email')}
                            />
                        </InputWrapper>
                    </Stack>
                    <Divider variant="fullWidth" />
                    <Stack>
                        <Typography variant="h5">Contact Details</Typography>
                        <InputWrapper label="Phone*">
                            <OutlinedInput
                                placeholder="Enter Phone Number"
                                {...register('phone')}
                            />
                        </InputWrapper>
                        <InputWrapper label="Email Address">
                            <CurrencyInput
                                placeholder="Enter Email Address"
                                {...register('email')}
                            />
                        </InputWrapper>
                    </Stack>
                    <Divider variant="fullWidth" />
                    <Stack sx={{ paddingBottom: { xs: 8, md: 0 } }}>
                        <Typography variant="h5">Bank Details</Typography>
                        <InputWrapper label="Account Holder Name">
                            <OutlinedInput
                                placeholder="Enter Account Holder Name"
                                {...register('bankAccountHolder')}
                            />
                        </InputWrapper>
                        <InputWrapper label="Bank Account Number">
                            <CurrencyInput
                                placeholder="Enter Bank Account Number"
                                {...register('bankAccountNumber')}
                            />
                        </InputWrapper>
                        <InputWrapper label="IFSC Code">
                            <CurrencyInput
                                placeholder="Enter IFSC Code"
                                {...register('bankIfscCode')}
                            />
                        </InputWrapper>
                    </Stack>
                    {/* <input type="submit" /> */}
                </Paper>
                <Stack className="button-container">
                    <Button color="secondary" variant="outlined">
                        SAVE AND EXIT
                    </Button>
                    <Button
                        type="submit"
                        onClick={handleSubmit(onAddDetailsSubmit)}
                        variant="contained"
                    >
                        NEXT STEP
                    </Button>
                </Stack>
            </Stack>
        </StyleContainer>
    )
}

const StyleContainer = styled(Stack)(({ theme }) => ({
    padding: theme.spacing(2, 0),
    position: 'relative',
    [theme.breakpoints.up('md')]: {
        flexDirection: 'row',
    },
    '.detail-container': {
        flex: 1,
        color: theme.palette.primary.contrastText,
        backgroundColor: theme.palette.background.default,
        borderRadius: 0,
    },
    '.form-container': {
        flex: 1,
        form: {
            display: 'flex',
            flexDirection: 'column',
            padding: theme.spacing(2),
            gap: theme.spacing(3),
            borderRadius: 0,
            paddingBottom: theme.spacing(10),
        },
        '.button-container': {
            marginTop: 'auto',
            padding: theme.spacing(2),
            bottom: 0,
            left: 0,
            backgroundColor: theme.palette.background.default,
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            position: 'absolute',
            gap: theme.spacing(2),
            '> button': { flex: 1 },
            [theme.breakpoints.up('md')]: {
                '> button': { flex: 'none' },
                justifyContent: 'space-between',
            },
        },
    },
}))
