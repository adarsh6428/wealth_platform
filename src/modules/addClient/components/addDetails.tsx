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
import { InputWrapper, RadioButtons } from 'src/components'
import { SmokingStatusOption, useDetails } from '../hooks'

export function AddDetail() {
    const { form } = useDetails()
    const { register, getValues } = form
    const [isDetailsExpanded, setsDetailsExpanded] = useState(false)
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    console.log(getValues())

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
                            <OutlinedInput
                                placeholder="Enter Email Address"
                                {...register('email')}
                            />
                        </InputWrapper>
                    </Stack>
                    <Divider variant="fullWidth" />
                </Paper>
                <Stack className="button-container">
                    <Button color="secondary" variant="outlined">
                        SAVE AND EXIT
                    </Button>
                    <Button variant="contained">NEXT STEP</Button>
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
            position: 'absolute',
            padding: theme.spacing(2),
            flexDirection: 'row',
            gap: theme.spacing(2),
            bottom: 0,
            width: '100%',
            backgroundColor: theme.palette.background.default,
            '> button': {
                flex: 1,
            },
            [theme.breakpoints.up('md')]: {
                justifyContent: 'flex-end',
                '> button': {
                    flex: 'none',
                },
            },
        },
    },
}))
