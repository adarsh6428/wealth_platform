import { Close, Done } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Chip,
    CircularProgress,
    Dialog,
    IconButton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { DropDown, PhoneInput, TextInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useRoleMasterData, useSaveUserData } from '..'

interface OnboardNewAgentDialogProps {
    showOnboardAgentDialog: boolean
    onCloseDialog: () => void
}

export const OnboardNewAgentDialog: React.FC<OnboardNewAgentDialogProps> = ({
    showOnboardAgentDialog,
    onCloseDialog,
}) => {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const [isOnboardLinkSentDialog, setIsOnboardLintSentDialog] =
        useState<boolean>(false)
    const [searchParams, setSearchParams] = useSearchParams()

    const {
        saveUserDataForm,
        handleFormSubmit,
        submitSuccess,
        setSubmitSuccess,
        useSaveAgentUserData,
    } = useSaveUserData()

    const { roleMasterData, getRoleMasterData } = useRoleMasterData()

    const handleCloseSuccessDialog = () => {
        setIsOnboardLintSentDialog(false)
        setSubmitSuccess(false)
        saveUserDataForm.reset()

        searchParams.set('category', 'NEW')
        setSearchParams(searchParams)
    }

    const findRoleByCode = (roleCode: string) =>
        roleMasterData.find((role) => role.rolecode === roleCode)

    const role: { roleName: string } | undefined = findRoleByCode(
        saveUserDataForm.getValues().role
    )

    useEffect(() => {
        if (submitSuccess) {
            setIsOnboardLintSentDialog(true)
            onCloseDialog()
        } else {
            setIsOnboardLintSentDialog(false)
        }
    }, [onCloseDialog, submitSuccess])

    return (
        <>
            <Dialog
                fullWidth
                maxWidth="md"
                open={showOnboardAgentDialog}
                onClose={onCloseDialog}
                PaperProps={{
                    style: {
                        background: 'unset',
                    },
                }}
            >
                <FormProvider {...saveUserDataForm}>
                    <form onSubmit={handleFormSubmit}>
                        <DialogStyles>
                            <IconButton
                                className="close-item"
                                onClick={onCloseDialog}
                                aria-label="Close button"
                            >
                                <Close />
                            </IconButton>
                            <Box className="onboard-form-container">
                                <Typography variant="h3">
                                    Onboard New Agent
                                </Typography>
                                <Typography variant="h6" sx={{ mt: 2 }}>
                                    Name and Contact Details
                                </Typography>

                                <Box className="agent-onboard-form">
                                    <TextInput
                                        name="name"
                                        label="Name *"
                                        placeholder="Enter Full Name"
                                        className="input-dark-bg"
                                        alphabetsOnly
                                        maxLength={50}
                                    />
                                    <PhoneInput
                                        label="Phone *"
                                        name="phone"
                                        placeholder="Enter Phone"
                                        className="input-dark-bg"
                                        variant="dark"
                                        numericOnly
                                        maxLength={10}
                                    />
                                    <TextInput
                                        name="email"
                                        label="Email *"
                                        placeholder="Enter Email"
                                        className="input-dark-bg"
                                        maxLength={50}
                                    />
                                    <Typography variant="body2">
                                        Onboarding link will be sent on the
                                        above contact details.
                                    </Typography>
                                    {isDesktop && (
                                        <LoadingButton
                                            loading={
                                                useSaveAgentUserData.isLoading
                                            }
                                            className="submit-agent-boarding-btn"
                                            type="submit"
                                        >
                                            SEND ONBOARDING LINK
                                        </LoadingButton>
                                    )}
                                </Box>
                            </Box>
                            <Box className="onboard-form-container info-side">
                                {getRoleMasterData.isLoading ? (
                                    <Box>
                                        <CircularProgress />
                                    </Box>
                                ) : (
                                    <DropDown
                                        // placeholder="Select Role"
                                        options={roleMasterData.map(
                                            (roleItem) => ({
                                                label: roleItem.roleName,
                                                value: roleItem.rolecode,
                                            })
                                        )}
                                        label="Role and Permissions"
                                        name="role"
                                        className="form-list-item-dropdown"
                                    />
                                )}

                                <List>
                                    <ListItem className="form-list-item">
                                        <ListItemIcon className="form-list-item-icon">
                                            <Done />
                                        </ListItemIcon>
                                        <ListItemText
                                            className="form-list-item-text"
                                            primary="Sell pre-underwritten Insurance policies"
                                        />
                                    </ListItem>
                                    <ListItem className="form-list-item">
                                        <ListItemIcon className="form-list-item-icon">
                                            <Done />
                                        </ListItemIcon>
                                        <ListItemText
                                            className="form-list-item-text"
                                            primary="Sell complex insurance policies via BQP"
                                        />
                                    </ListItem>
                                    <ListItem className="form-list-item">
                                        <ListItemIcon className="form-list-item-icon">
                                            <Done />
                                        </ListItemIcon>
                                        <ListItemText
                                            className="form-list-item-text"
                                            primary="Onboard more agents"
                                        />
                                    </ListItem>
                                    <ListItem className="form-list-item">
                                        <ListItemIcon className="form-list-item-icon">
                                            <Done />
                                        </ListItemIcon>
                                        <ListItemText
                                            className="form-list-item-text"
                                            primary="Another feature that could be decided later"
                                        />
                                    </ListItem>
                                </List>
                                {!isDesktop && (
                                    <LoadingButton
                                        loading={useSaveAgentUserData.isLoading}
                                        className="submit-agent-boarding-btn"
                                        type="submit"
                                    >
                                        SEND ONBOARDING LINK
                                    </LoadingButton>
                                )}
                            </Box>
                        </DialogStyles>
                    </form>
                </FormProvider>
            </Dialog>

            <Dialog
                fullWidth
                maxWidth="md"
                open={isOnboardLinkSentDialog}
                onClose={() => handleCloseSuccessDialog()}
                PaperProps={{
                    style: {
                        background: theme.palette.common.greenWarm,
                    },
                }}
            >
                <LinkSentDialogSpeed>
                    <IconButton
                        className="close-icon-btn"
                        onClick={() => handleCloseSuccessDialog()}
                    >
                        <Close />
                    </IconButton>
                    <IconButton className="big-tick-icon">
                        <Done />
                    </IconButton>

                    <Typography variant="h3" className="dialog-title">
                        {`Onboarding link successfully sent to 
                        ${saveUserDataForm.getValues().name}!`}
                    </Typography>

                    <Typography variant="body1">
                        {`${saveUserDataForm.getValues().name} | ${
                            saveUserDataForm.getValues().phone
                        } | ${saveUserDataForm.getValues().email}`}
                    </Typography>
                    <Chip
                        label={role ? role.roleName : ''}
                        sx={{
                            background: theme.palette.common.darkBlue,
                        }}
                    />
                </LinkSentDialogSpeed>
            </Dialog>
        </>
    )
}

const DialogStyles = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    borderRadius: theme.spacing(2.5),
    background: theme.palette.common.darkBlue,
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '3fr 2fr',
    },
    '.close-item': {
        position: 'absolute',
        top: '16px',
        right: '16px',
        fontSize: '13px',
        fontWeight: 700,
        color: theme.palette.common.white,
    },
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
    '.submit-agent-boarding-btn': {
        background: theme.palette.common.greenWarm,
        border: 0,
        padding: '12px 32px',
        alignSelf: 'center',
        borderRadius: '40px',
        color: theme.palette.common.white,
        fontSize: theme.spacing(1.8),
        fontWeight: 700,
        [theme.breakpoints.up('md')]: {
            alignSelf: 'flex-end',
        },
    },
    '.MuiFormControl-root': {
        '& .MuiTypography-overline': {
            lineHeight: 1.5,
        },
    },
    '.form-list-item-dropdown': {
        background: theme.palette.common.darkBlue,
        padding: '0 24px',
        fontSize: '13px',
        borderRadius: '20px',
        '& .MuiSelect-select': {
            padding: '8px 20px',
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
        background: theme.palette.common.lightGreen2,
    },
    '.close-icon-btn': {
        position: 'absolute',
        top: 20,
        right: 24,
    },
    '.dialog-title': {
        maxWidth: 500,
        textAlign: 'center',
    },
}))
