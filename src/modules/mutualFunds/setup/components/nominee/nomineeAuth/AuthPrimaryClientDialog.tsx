import { Box, Button, Dialog, Fab, Typography } from '@mui/material'
import { EFundSetupSteps, useMFSetupFormContext } from 'src/providers'

interface AuthPrimaryClientProps {
    open: boolean
    onClose: () => void
}
export const AuthPrimaryClientDialog = ({
    open,
    onClose,
}: AuthPrimaryClientProps) => {
    const { setActiveFundSetupStep } = useMFSetupFormContext()
    return (
        <Dialog
            onClose={onClose}
            open={open}
            onClick={onClose}
            fullWidth
            PaperProps={{
                sx: {
                    display: 'flex',
                    flexDirection: 'column',
                    p: 2,
                    gap: 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 4,
                },
            }}
        >
            <Fab
                sx={{
                    height: 100,
                    width: 100,
                    alignSelf: 'center',
                    justifySelf: 'center',
                    backgroundColor: 'warning.light',
                }}
            >
                <Box component="img" src="/assets/icons/how_to_reg.svg" />
            </Fab>
            <Typography textAlign="center" variant="h5" fontWeight={800}>
                Let&apos;s authenticate the primary client first, before we can
                authenticate nominees.
            </Typography>
            <Button
                onClick={() => {
                    onClose()
                    setActiveFundSetupStep(EFundSetupSteps.accountSetup, {
                        editAcc: 'false',
                    })
                }}
            >
                Authenticate Primary Client
            </Button>
        </Dialog>
    )
}
