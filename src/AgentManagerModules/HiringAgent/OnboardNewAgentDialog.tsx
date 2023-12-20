import { yupResolver } from '@hookform/resolvers/yup'
import DoneIcon from '@mui/icons-material/Done'
import {
    Box,
    Chip,
    Dialog,
    IconButton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    MenuItem,
    OutlinedInput,
    Select,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { InputWrapper } from 'src/components'
import { TonboardAgentFormSchema, onBoardAgentSchema } from 'src/utilities'

interface OnboardNewAgentDialogProps {
    onCloseDialog: () => void
}

export const OnboardNewAgentDialog: React.FC<OnboardNewAgentDialogProps> = ({
    onCloseDialog,
}) => {
    const [isOnboardLinkSentDialog, setIsOnboardLintSentDialog] =
        useState<boolean>(false)

    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(onBoardAgentSchema),
    })

    const onSubmit = (data: TonboardAgentFormSchema) => {
        console.log(data)
        setIsOnboardLintSentDialog(true)
    }

    return (
        <>
            <Dialog
                fullWidth
                maxWidth="md"
                open
                onClose={onCloseDialog}
                PaperProps={{
                    style: {
                        background: 'unset',
                    },
                }}
            >
                <form onSubmit={handleSubmit(onSubmit)}>
                    <DialogStyles>
                        <Box className="onboard-form-container">
                            <Typography className="form-title">
                                Onboard New Agent
                            </Typography>
                            <Typography className="form-subtitle">
                                Name and Contact Details
                            </Typography>

                            <Box className="agent-onboard-form">
                                <InputWrapper
                                    className="form-input"
                                    label="Name"
                                >
                                    <OutlinedInput
                                        type="text"
                                        {...register('name')}
                                        className="input-dark-bg"
                                        placeholder="Enter Full Name"
                                    />
                                    {errors.name?.message && (
                                        <p className="error-text">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </InputWrapper>
                                <InputWrapper label="Phone">
                                    <OutlinedInput
                                        type="text"
                                        {...register('phone')}
                                        className="input-dark-bg"
                                        placeholder="Enter Phone"
                                    />
                                    {errors.phone?.message && (
                                        <p className="error-text">
                                            {errors.phone.message}
                                        </p>
                                    )}
                                </InputWrapper>

                                <InputWrapper label="Email">
                                    <OutlinedInput
                                        type="text"
                                        {...register('email')}
                                        className="input-dark-bg"
                                        placeholder="Enter Email"
                                    />
                                    {errors.email?.message && (
                                        <p className="error-text">
                                            {errors.email?.message}
                                        </p>
                                    )}
                                </InputWrapper>
                                <Typography className="form-text">
                                    Onboarding link will be sent on the above
                                    contact details.
                                </Typography>
                                <button
                                    className="submit-agent-boarding-btn"
                                    type="submit"
                                >
                                    SEND ONBOARDING LINK
                                </button>
                            </Box>
                        </Box>
                        <Box className="onboard-form-container info-side">
                            <Select
                                variant="standard"
                                className="form-list-item-dropdown"
                                defaultValue={1}
                                disableUnderline
                                {...register('role')}
                            >
                                <MenuItem value={1} selected>
                                    Broker Qualified Person
                                </MenuItem>

                                <MenuItem value={2} selected>
                                    Point of Sales Person
                                </MenuItem>

                                <MenuItem value={3} selected>
                                    Insurance Manager
                                </MenuItem>

                                <MenuItem value={4} selected>
                                    RMF Employee
                                </MenuItem>

                                <MenuItem value={5} selected>
                                    Anything Else
                                </MenuItem>
                            </Select>

                            <List>
                                <ListItem className="form-list-item">
                                    <ListItemIcon className="form-list-item-icon">
                                        <DoneIcon />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="form-list-item-text"
                                        primary="Sell pre-underwritten Insurance policies"
                                    />
                                </ListItem>
                                <ListItem className="form-list-item">
                                    <ListItemIcon className="form-list-item-icon">
                                        <DoneIcon />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="form-list-item-text"
                                        primary="Sell complex insurance policies via BQP"
                                    />
                                </ListItem>
                                <ListItem className="form-list-item">
                                    <ListItemIcon className="form-list-item-icon">
                                        <DoneIcon />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="form-list-item-text"
                                        primary="Onboard more agents"
                                    />
                                </ListItem>
                                <ListItem className="form-list-item">
                                    <ListItemIcon className="form-list-item-icon">
                                        <DoneIcon />
                                    </ListItemIcon>
                                    <ListItemText
                                        className="form-list-item-text"
                                        primary="Another feature that could be decided later"
                                    />
                                </ListItem>
                            </List>
                        </Box>
                    </DialogStyles>
                </form>
            </Dialog>

            <Dialog
                fullWidth
                maxWidth="md"
                open={isOnboardLinkSentDialog}
                onClose={() => setIsOnboardLintSentDialog(false)}
                PaperProps={{
                    style: {
                        background: '#268653',
                    },
                }}
            >
                <LinkSentDialogSpeed>
                    <IconButton className="big-tick-icon">
                        <DoneIcon />
                    </IconButton>

                    <Typography className="dialog-title">
                        Onboarding link successfully sent to Rohan!
                    </Typography>

                    <Typography>
                        Rohan Vikram Sharma | 93831 49494 |
                        rohan.sharma@gmail.com
                    </Typography>
                    <Chip
                        label="Broker Qualified Person"
                        sx={{
                            background: '#003A4A',
                        }}
                    />
                </LinkSentDialogSpeed>
            </Dialog>
        </>
    )
}

const DialogStyles = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: '3fr 2fr',
    borderRadius: theme.spacing(2.5),
    background: '#003A4A',
    '.onboard-form-container': {
        borderRadius: 'unset',
        padding: '25px',
        '&.info-side': {
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            flexDirection: 'column',
            background: '#0A5F75',
            borderRadius: `0 ${theme.spacing(2.5)} ${theme.spacing(2.5)} 0`,
        },
    },
    '.input-dark-bg': {
        background: theme.palette.background.default,
    },
    '.form-title': {
        fontSize: '32px',
        fontWeight: '900',
    },
    '.form-subtitle': {
        fontSize: '16px',
        fontWeight: '900',
        marginTop: theme.spacing(2),
    },
    '.agent-onboard-form': {
        display: 'flex',
        flexDirection: 'column',
        gap: '1em',
        marginTop: theme.spacing(2),
        '& label': {
            fontWeight: '400',
            fontSize: '14px !important',
        },
        '& input': {
            padding: '12px 16px',
            borderRadius: theme.spacing(1),
            fontSize: '14px',
        },
    },
    '.form-text': {
        fontSize: '13px',
    },
    '.error-text': {
        margin: 0,
        color: theme.palette.error.main,
        fontSize: '13px',
    },
    '.submit-agent-boarding-btn': {
        background: '#268653',
        border: 0,
        padding: '12px 32px',
        alignSelf: 'flex-end',
        borderRadius: '40px',
        color: theme.palette.common.white,
        fontSize: theme.spacing(1.8),
        fontWeight: 700,
    },
    '.MuiFormControl-root': {
        '& .MuiTypography-overline': {
            lineHeight: 1.5,
        },
    },
    '.form-list-item-dropdown': {
        background: '#003A4A',
        padding: '2px 24px',
        fontSize: '13px',
        borderRadius: '20px',
        '& .MuiSelect-iconStandard': {
            right: theme.spacing(1),
        },
    },
    '.form-list-item': {
        padding: 0,
        alignItems: 'center',
        '& .form-list-item-icon': {
            minWidth: '32px',
            color: theme.palette.common.lightGreen,
        },
        '& .form-list-item-text span': {
            fontSize: '13px',
        },
    },
}))

const LinkSentDialogSpeed = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    alignItems: 'center',
    padding: '100px 0',
    '.big-tick-icon': {
        padding: theme.spacing(4),
        background: theme.palette.common.lightGreen,
    },
    '.dialog-title': {
        fontSize: theme.spacing(4),
        fontWeight: 700,
        maxWidth: 500,
        textAlign: 'center',
    },
}))
