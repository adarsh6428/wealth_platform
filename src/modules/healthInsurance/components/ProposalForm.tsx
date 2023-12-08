import MoreVertIcon from '@mui/icons-material/MoreVert'
import {
    Box,
    Button,
    Container,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { FormStepper, Header } from 'src/components'

export const ProposalForm = () => {
    const [isReadMoreTextExpanded, setIsReadMoreTextExpanded] =
        useState<boolean>(false)
    const string =
        'You will need to fill in information about the risk you are insuring e.g. the rebuild cost of your house or car insurance. Invidunt duo labore in. Molestie et diam sit labore ut et rebum magna amet autem diam ut te ipsum. Et diam eleifend ullamcorper aliquyam accusam sadipscing ipsum diam et elitr rebum vero et. Eos invidunt wisi diam velit ullamcorper. Ut dolor tempor ipsum elitr. Voluptua erat dolor clita lorem et nobis et odio voluptua at rebum feugait sadipscing amet dolor nostrud ipsum euismod. Accumsan vero eirmod.'

    const handleShowMore = () => {
        setIsReadMoreTextExpanded(!isReadMoreTextExpanded)
    }

    return (
        <ProposalFormStyle>
            <Container className="main-content">
                <Header
                    disableBack
                    centerAligned={false}
                    options={{
                        icon: {
                            secondary: <MoreVertIcon />,
                        },
                        text: {
                            title: 'Proposal Form',
                            subtitle: '#249829-39401 |  Rohan Sharma',
                        },
                    }}
                />

                <FormStepper
                    steps={[
                        { label: '', value: 'Step 1/5' },
                        { label: '', value: 'Step 2/5' },
                        { label: '', value: 'Step 3/5' },
                        { label: '', value: 'Step 4/5' },
                        { label: '', value: 'Step 5/5' },
                    ]}
                    showControls
                    variant="secondary"
                    activeStep="Step 3/5"
                />

                <Box sx={{ padding: 2 }}>
                    <Typography variant="h4" className="title">
                        Health Questions
                    </Typography>

                    <Typography className="text">
                        {isReadMoreTextExpanded ? (
                            <>
                                {string}{' '}
                                <Button
                                    onClick={handleShowMore}
                                    variant="text"
                                    className="read-more-less-btn"
                                >
                                    SHOW LESS
                                </Button>{' '}
                            </>
                        ) : (
                            <>
                                {`${string.substring(0, 120)}...`}{' '}
                                <Button
                                    onClick={handleShowMore}
                                    variant="text"
                                    className="read-more-less-btn"
                                >
                                    SHOW MORE
                                </Button>
                            </>
                        )}
                    </Typography>

                    <Typography variant="h6" className="sub-title">
                        A. Are you in good health and not on a hazardous
                        occupation?
                    </Typography>

                    <Typography className="text">
                        I declare that I am in good health, and my occupation is
                        not listed as a hazardous occupation.
                    </Typography>

                    <Typography variant="h6" className="sub-title">
                        B. Have you ever suffered from or are suferring anything
                        from the following?
                    </Typography>

                    <Typography className="text">
                        (a) Chest pain or heart attack or any other heart
                        disease.
                        <br />
                        (b) Cancer, tumour, growth, or cyst of any kind.
                        <br />
                        (c) Stroke, paralysis, epilepsy, any psychiatric/mental
                        disorder, disorder of brain/nervous system, or any kind
                        of physical disabilities.
                        <br />
                        (d) Asthma, tuberculosis, or other lung disorders.
                        <br />
                        (e) Diseases or disorders of muscles, bones, or joints,
                        arthritis, or blood disorder (anaemia) or any endocrine
                        disorder.
                        <br />
                        (f) Diseases of the kidney, digestive system (stomach,
                        pancreas, gall bladder, intestines), liver, hepatitis B
                        or C, or HIV/AIDS infection.
                        <br />
                        (g) Diabetes, high blood sugar, high blood pressure,
                        raised cholesterol.
                        <br />
                        (h) Any chronic infection, recurrent pain, or any other
                        medical condition not mentioned.
                    </Typography>

                    <Typography variant="h6" className="sub-title">
                        C. Ever had undergone surgery or currently under
                        treatment?
                    </Typography>

                    <Typography className="text">
                        Are you currently under treatment or medication, or have
                        you ever been advised to undergo surgery, medical
                        investigation, or medical treatment for any medical
                        condition (other than minor conditions like cold, flu,
                        etc.)?
                    </Typography>

                    <Typography variant="h6" className="sub-title">
                        D. Any previous exclusions imposed on you for previous
                        insurance covers?
                    </Typography>

                    <Typography className="text">
                        Have you ever been declined, deferred, and accepted at
                        special terms, had cover reduced, or had an exclusion
                        imposed for any life, health, or accident insurance
                        cover?
                    </Typography>
                </Box>
            </Container>
        </ProposalFormStyle>
    )
}

const ProposalFormStyle = styled(Stack)(({ theme }) => ({
    '.title': {
        marginTop: theme.spacing(2),
    },
    '.sub-title': {
        marginTop: theme.spacing(2),
    },
    '.main-content': {
        background: theme.palette.background.paper,
        padding: 0,
        minHeight: '100vh',
    },
    '.text': {
        marginTop: theme.spacing(1),
        lineHeight: '24px',
        fontSize: '14px',
    },
    '.read-more-less-btn': {
        padding: theme.spacing(0),
        textDecoration: 'underline',
        color: theme.palette.common.white,
        fontWeight: '700',
        marginLeft: theme.spacing(1),
        '&:hover': {
            textDecoration: 'underline',
        },
    },
}))
