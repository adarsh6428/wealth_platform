import { CheckCircle } from '@mui/icons-material'
import {
    Dialog,
    DialogContent,
    Divider,
    IconButton,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { LobList } from 'src/utilities'
import { useProposalCustomerData } from '../Hooks'

export const VerificationSuccessful = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isMobile } = useViewPort()
    const [searchParams] = useSearchParams()
    const { agentDetails, quotationDetails } = useProposalCustomerData()

    const isOpen = searchParams.get('success')

    return (
        <Dialog
            open={!!isOpen}
            onClose={() => navigate(-1)}
            fullScreen={isMobile}
            PaperProps={{
                style: {
                    backgroundColor: theme.palette.success.light,
                    textAlign: 'center',
                },
            }}
        >
            <DialogContent>
                <StyledVerificationSuccessful>
                    <IconButton className="icon-check-container">
                        <CheckCircle
                            sx={{
                                color: theme.palette.common.lightGreen2,
                                fontSize: '44px',
                            }}
                        />
                    </IconButton>
                    <Typography variant="h4">
                        {`${
                            LobList?.[
                                quotationDetails?.quotationdetailList?.[0]
                                    ?.lob as keyof typeof LobList
                            ]
                        } Insurance Purchase Approved!`}
                    </Typography>
                    <Typography variant="body1">
                        Thank you for choosing WealthRight.
                    </Typography>
                    <Divider sx={{ marginY: theme.spacing(2) }} flexItem />
                    <Typography variant="h4">
                        {
                            quotationDetails?.quotationdetailList?.[0]
                                ?.prodschemename
                        }
                    </Typography>
                    <Typography variant="body1">
                        Further details and documents are available with your
                        agent - {agentDetails?.firstName}.
                    </Typography>
                </StyledVerificationSuccessful>
            </DialogContent>
        </Dialog>
    )
}

const StyledVerificationSuccessful = styled(Stack)(({ theme }) => ({
    height: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(3),
    '.icon-check-container': {
        backgroundColor: theme.palette.common.white,
        width: '64px',
        height: '64px',
        boxShadow: '0 10px 12px rgba(0,0,0,0.1)',
    },
}))
