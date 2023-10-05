import {
    Add,
    ArrowBack,
    LockPerson,
    ModeEdit,
    MoreVert,
    StarOutline,
} from '@mui/icons-material'
import {
    Box,
    Card,
    CardContent,
    Container,
    Grid,
    IconButton,
    Theme,
    Typography,
    styled,
    useMediaQuery,
} from '@mui/material'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoalsContext } from 'src/providers'
import IntiateGoalDialog from './IntiateGoalDialog'
import { SaveAndProceedBtn } from './SaveAndProceedBtn'

export const GoalToIntiatePlaning = () => {
    const navigate = useNavigate()
    const {
        selectedLifeStage,
        selectedGoalValues,
        setSelectedLifeStage,
        setSelectedGoalValues,
        selectedOption,
    } = useGoalsContext()
    const isDesktop = useMediaQuery((theme: Theme) =>
        theme.breakpoints.up('md')
    )
    const [openDialog, setOpenDialog] = useState(false)
    const [showUpdateValue, setShowUpdateValue] = useState(false)

    const handleDialogToggle = () => {
        setShowUpdateValue(!showUpdateValue)
        if (showUpdateValue) {
            setOpenDialog(!openDialog)
        }
        console.log('selectedLifeStage:', setSelectedLifeStage)
        console.log('selectedGoalValues:', selectedGoalValues)
        console.log('selectedOption:', selectedOption)
    }

    const AddLeadHeaderStyled = styled(Box)(({ theme }) => ({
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

    return (
        <>
            <AddLeadHeaderStyled
                sx={{
                    position: 'fixed',
                    top: 0,
                    width: '100%',
                    backgroundColor: '#000',
                    padding: '16px',
                    zIndex: 1000,
                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                }}
            >
                <ArrowBack onClick={() => navigate('/goals')} />

                <Box className="icon-container">
                    <Box component="img" src="/assets/images/addLead.png" />
                    <Typography variant="h6" className="text-content">
                        Goal Planning
                    </Typography>
                </Box>
                <Typography sx={{ color: 'black' }}>.</Typography>
            </AddLeadHeaderStyled>

            <Container
            // sx={{
            //     marginBottom: isDesktop ? '' : '85px',
            // }}
            >
                <Card sx={{ borderRadius: '20px', marginTop: '16px' }}>
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={4}>
                                <img
                                    src="/assets/images/Married With Kids 1.png"
                                    alt="Married With Kids"
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                />
                            </Grid>

                            <Grid item xs={8}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            opacity: 0.6,
                                            fontSize: 'medium',
                                        }}
                                    >
                                        Life Stage
                                    </Typography>
                                    <IconButton>
                                        <ModeEdit />
                                    </IconButton>
                                </div>
                                <Typography
                                    variant="body1"
                                    sx={{ fontSize: 'small' }}
                                >
                                    Married with Grown Up Children
                                </Typography>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
                <Card sx={{ borderRadius: '20px', marginTop: '16px' }}>
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={12}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            opacity: 0.6,
                                            fontSize: 'medium',
                                        }}
                                    >
                                        Risk Profile
                                    </Typography>
                                    <IconButton>
                                        <ModeEdit />
                                    </IconButton>
                                </div>
                                <Typography variant="body1">
                                    I don’t want to lose any of my principal
                                    under any circumstances no matter how low my
                                    return is.
                                </Typography>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            backgroundColor: '#00FF00',
                                            marginTop: '10px',
                                            display: 'inline-block',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            color: '#475569',
                                        }}
                                    >
                                        LOW RISK, LOW RETURNS
                                    </Typography>
                                    <IconButton>
                                        <LockPerson />
                                    </IconButton>
                                </div>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '10px',
                    }}
                >
                    <Typography
                        variant="body1"
                        sx={{
                            marginTop: '10px',
                            display: 'inline-block',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '1.5em',
                        }}
                    >
                        Select goals to initiate planning
                    </Typography>
                    <IconButton>
                        <Add />
                    </IconButton>
                </Box>

                <Card
                    sx={{
                        marginTop: '10px',
                        borderRadius: '20px',
                    }}
                >
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={3}>
                                <IconButton>
                                    <StarOutline />
                                </IconButton>
                            </Grid>

                            <Grid item xs={3}>
                                <img
                                    src="/assets/images/Childs_Education_ICON.png"
                                    alt="Childs_Education"
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                />
                            </Grid>

                            <Grid item xs={6}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography variant="body2">
                                        Children’s Education
                                    </Typography>
                                    <IconButton>
                                        <MoreVert />
                                    </IconButton>
                                </div>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontSize: 'small',
                                        opacity: 0.6,
                                    }}
                                >
                                    Tentative investment of₹45 to ₹55K / M
                                </Typography>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        marginTop: '10px',
                        borderRadius: '20px',
                    }}
                >
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={3}>
                                <IconButton>
                                    <StarOutline />
                                </IconButton>
                            </Grid>

                            <Grid item xs={3}>
                                <img
                                    src="/assets/images/Travel_Abroad_ICON.png"
                                    alt="Travel_Abroad"
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                />
                            </Grid>

                            <Grid item xs={6}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography variant="body2">
                                        Travel Abroad
                                    </Typography>
                                    <IconButton>
                                        <MoreVert />
                                    </IconButton>
                                </div>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontSize: 'small',
                                        opacity: 0.6,
                                    }}
                                >
                                    Tentative investment of₹45 to ₹55K / M
                                </Typography>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        marginTop: '10px',
                        borderRadius: '20px',
                    }}
                >
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={3}>
                                <IconButton>
                                    <StarOutline />
                                </IconButton>
                            </Grid>

                            <Grid item xs={3}>
                                <img
                                    src="/assets/images/Dream_Car_ICON.png"
                                    alt="Dream_Car"
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                />
                            </Grid>

                            <Grid item xs={6}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography variant="body2">
                                        Dream Car
                                    </Typography>
                                    <IconButton>
                                        <MoreVert />
                                    </IconButton>
                                </div>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontSize: 'small',
                                        opacity: 0.6,
                                    }}
                                >
                                    Tentative investment of₹45 to ₹55K / M
                                </Typography>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        marginTop: '10px',
                        borderRadius: '20px',
                    }}
                >
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={3}>
                                <IconButton>
                                    <StarOutline />
                                </IconButton>
                            </Grid>

                            <Grid item xs={3}>
                                <img
                                    src="/assets/images/StartUp 1.png"
                                    alt="StartUp"
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                />
                            </Grid>

                            <Grid item xs={6}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: '#FF0000',
                                        }}
                                    >
                                        ! Details Pending
                                    </Typography>
                                    <IconButton>
                                        <MoreVert />
                                    </IconButton>
                                </div>
                                <Typography variant="body1">Startup</Typography>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                <Card
                    sx={{
                        marginTop: '10px',
                        borderRadius: '20px',
                    }}
                >
                    <CardContent>
                        <Grid container alignItems="center">
                            <Grid item xs={3}>
                                <IconButton>
                                    <StarOutline />
                                </IconButton>
                            </Grid>

                            <Grid item xs={3}>
                                <img
                                    src="/assets/images/Destination_Wedding_ICON.png"
                                    alt="Destination_Wedding"
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                />
                            </Grid>

                            <Grid item xs={6}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: '#FF0000',
                                        }}
                                    >
                                        ! Details Pending
                                    </Typography>
                                    <IconButton>
                                        <MoreVert />
                                    </IconButton>
                                </div>
                                <Typography variant="body1">
                                    Destination Wedding
                                </Typography>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                <IntiateGoalDialog
                    openDialog={openDialog}
                    handleDialogToggle={handleDialogToggle}
                />

                {showUpdateValue ? (
                    <Typography
                        sx={{
                            textAlign: 'center',
                            marginTop: '10px',
                            backgroundColor: '#004B30',
                            padding: '8px 0',
                            borderRadius: '10px',
                        }}
                    >
                        Investment of ~ ₹65 to ₹70K / M starting immediately
                    </Typography>
                ) : (
                    ''
                )}
            </Container>

            <SaveAndProceedBtn
                isDesktop={isDesktop}
                handleDialogToggle={handleDialogToggle}
            />
        </>
    )
}
