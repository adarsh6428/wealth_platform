import { Close } from '@mui/icons-material'
import {
    Box,
    Dialog,
    Divider,
    Step,
    Stepper,
    Typography,
    styled,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import clsx from 'clsx'
import { Dispatch, SetStateAction } from 'react'
import { DarkPaper } from 'src/components'
import { AddDetail, AddKyc } from './components'
import { EAddClientSteps, addClinetSteps, useAddClient } from './useAddClient'

interface IProps {
    setOpenDialogs: Dispatch<SetStateAction<boolean>>
}

function AddClientHeader({ setOpenDialogs }: IProps) {
    return (
        <AddLeadHeaderStyled>
            <Box className="icon-container">
                <Box component="img" src="/assets/images/addLead.png" />
                <Typography variant="h6" className="text-content">
                    Add New Client
                </Typography>
            </Box>

            <Close onClick={() => setOpenDialogs(false)} />
        </AddLeadHeaderStyled>
    )
}

export function AddClientDialog() {
    const theme = useTheme()
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'))

    const { activeStep, openDialog, setOpenDialog, setActiveStep } =
        useAddClient()
    return (
        // <Box>
        <Dialog
            fullWidth
            PaperComponent={DarkPaper}
            maxWidth="md"
            fullScreen={fullScreen}
            open={openDialog}
        >
            <Box
                sx={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    backgroundColor: 'background.default',
                }}
            >
                <AddClientHeader setOpenDialogs={setOpenDialog} />

                <StyledStepper alternativeLabel connector={null}>
                    {addClinetSteps.map((item) => (
                        <Step active={item.id === activeStep} key={item.id}>
                            <Divider
                                className={clsx('step-indicator', {
                                    active: item.id === activeStep,
                                })}
                            />
                            <Typography
                                paddingTop={2}
                                fontSize={11}
                                fontWeight={700}
                            >
                                {item.label}
                            </Typography>
                        </Step>
                    ))}
                </StyledStepper>
                {activeStep === EAddClientSteps.kyc && (
                    <AddKyc setActiveSteps={setActiveStep} />
                )}
            </Box>
            {activeStep === EAddClientSteps.addDetail && <AddDetail />}
        </Dialog>
        // </Box>
    )
}

const StyledStepper = styled(Stepper)(({ theme }) => ({
    '.step-indicator': {
        borderWidth: 4,
        borderRadius: 4,
        '&.active': {
            borderColor: theme.palette.success.main,
        },
    },
}))
const AddLeadHeaderStyled = styled(Box)(({ theme }) => ({
    // backgroundColor:'black',
    height: 50,
    alignItems: 'center',
    padding: theme.spacing(4),
    display: 'flex',
    justifyContent: 'space-between',
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(4),
        '.text-content': {},
    },
}))
