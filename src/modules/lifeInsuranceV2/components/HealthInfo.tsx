import { ChevronRight, ErrorOutline } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    FormControlLabel,
    Grid,
    Radio,
    RadioGroup,
    Switch,
    Tab,
    Tabs,
    Typography,
    useTheme,
} from '@mui/material'
import React from 'react'
import { ELifeInsuranceSteps, useLifeInsuranceContext } from 'src/providers'
import { healthQuestion } from '../constants'

export function HealthInfo() {
    const theme = useTheme()
    const [value, setValue] = React.useState('one')

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue)
    }

    const { setActiveStep } = useLifeInsuranceContext()

    return (
        <Container sx={{ padding: 0, margin: 0, paddingX: 1 }}>
            <Typography fontSize={30} fontWeight="fontWeightBold">
                Health Questions
            </Typography>
            <Typography>
                You will need to fill in Information about the risk you are
                insuring e.g. the rebuild cost of your house or ca...
            </Typography>
            <Box
                my={2}
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    padding: 1,
                    borderRadius: 7,
                    marginX: 2,
                }}
            >
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="wrapped label tabs example"
                    variant="scrollable"
                    scrollButtons
                    allowScrollButtonsMobile
                >
                    <Tab
                        label={
                            <Box
                                display="flex"
                                alignItems="center"
                                alignContent="center"
                            >
                                <Box flexGrow={1}>
                                    <Box fontSize={13}>Primary Applicant</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Sharma
                                    </Box>
                                </Box>
                                <Box flexShrink={1} p={1}>
                                    <ChevronRight />
                                </Box>
                            </Box>
                        }
                    />
                    <Tab
                        label={
                            <Box
                                display="flex"
                                alignItems="center"
                                alignContent="center"
                            >
                                <Box flexGrow={1}>
                                    <Box fontSize={13}>Applicant Two</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Vikram Singh
                                    </Box>
                                </Box>
                                <Box flexShrink={1} p={1}>
                                    <ChevronRight />
                                </Box>
                            </Box>
                        }
                    />
                    <Tab
                        label={
                            <Box
                                display="flex"
                                alignItems="center"
                                alignContent="center"
                            >
                                <Box flexGrow={1}>
                                    <Box fontSize={13}>Applicant Three</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Vijay Singh
                                    </Box>
                                </Box>
                                <Box flexShrink={1} p={1}>
                                    <ChevronRight />
                                </Box>
                            </Box>
                        }
                    />
                </Tabs>
            </Box>
            <Box
                sx={{
                    display: 'flex',
                    alignContent: 'center',
                    alignItems: 'center',
                    backgroundColor: theme.palette.background.paper,
                    padding: 1,
                    paddingX: 2,
                    borderRadius: 7,
                    marginBottom: 2,
                    marginX: 2,
                }}
            >
                <Box flexGrow={1}>Answer to all</Box>
                <Box flexShrink={1} p={1}>
                    <Switch />
                </Box>
            </Box>

            <Box px={2}>
                {healthQuestion.map((ques) => (
                    <Box key={ques.id} p={1} mb={1}>
                        <Typography
                            fontSize={20}
                            fontWeight="fontWeightBold"
                            my={1}
                        >
                            {ques.question}
                        </Typography>
                        <Typography my={1} fontWeight={400} mb={2}>
                            {ques.description}
                        </Typography>
                        <RadioGroup>
                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <Box
                                        sx={{
                                            backgroundColor:
                                                theme.palette.background.paper,
                                            padding: 2,
                                            borderRadius: 7,
                                        }}
                                    >
                                        <FormControlLabel
                                            value="yes"
                                            control={<Radio />}
                                            label="Yes"
                                        />
                                    </Box>
                                </Grid>
                                <Grid item xs={6}>
                                    <Box
                                        sx={{
                                            backgroundColor:
                                                theme.palette.background.paper,
                                            padding: 2,
                                            borderRadius: 7,
                                        }}
                                    >
                                        <FormControlLabel
                                            value="no"
                                            control={<Radio />}
                                            label="No"
                                        />
                                    </Box>
                                </Grid>
                            </Grid>
                        </RadioGroup>
                    </Box>
                ))}
            </Box>
            <Box
                display="flex"
                alignItems="center"
                alignContent="center"
                sx={{
                    backgroundColor: theme.palette.background.default,
                    p: 2,
                }}
            >
                <Box flexShrink={1} p={1}>
                    <ErrorOutline sx={{ fontSize: 35 }} />
                </Box>
                <Box flexGrow={1}>
                    <Box>
                        <Typography
                            component="span"
                            fontSize={20}
                            fontWeight={900}
                        >
                            6,504 / M
                        </Typography>
                        <Typography component="span" fontSize={13}>
                            {' '}
                            (inc. taxes)
                        </Typography>
                    </Box>
                    <Box>Payble Premium</Box>
                </Box>
                <Box flexShrink={1}>
                    <Button
                        variant="contained"
                        onClick={() =>
                            setActiveStep(ELifeInsuranceSteps.document)
                        }
                    >
                        Next
                    </Button>
                </Box>
            </Box>
        </Container>
    )
}
