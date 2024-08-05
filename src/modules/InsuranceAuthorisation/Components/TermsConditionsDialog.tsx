import { Close } from '@mui/icons-material'
import {
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { InsuranceTermsConditionContent } from '../TermsConditionsContent'

export const TermsAndConditions = ({
    customerName,
    agentName,
    agentCompany,
}: {
    customerName: string
    agentName: string
    agentCompany: string
}) => {
    const theme = useTheme()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const isOpen = searchParams.get('conditionsOpen')

    return (
        <Dialog
            open={!!isOpen}
            onClose={() => navigate(-1)}
            fullScreen
            PaperProps={{
                style: {
                    backgroundColor: theme.palette.background.default,
                },
            }}
        >
            <DialogTitle>
                <Stack
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography variant="h6">
                        Transaction&apos;s Terms & Conditions
                    </Typography>
                    <IconButton onClick={() => navigate(-1)}>
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                <Stack gap={0.5}>
                    {InsuranceTermsConditionContent.map((item) => (
                        <>
                            <Typography variant="body1" fontWeight={700} mt={1}>
                                {item.title}
                            </Typography>
                            <Typography variant="body2">
                                {item.description(
                                    customerName,
                                    agentName,
                                    agentCompany
                                )}
                            </Typography>
                        </>
                    ))}
                </Stack>
            </DialogContent>
        </Dialog>
    )
}
