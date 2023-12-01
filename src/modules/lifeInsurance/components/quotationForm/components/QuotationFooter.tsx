import { InfoOutlined } from '@mui/icons-material'
import { Button, IconButton, Stack, Typography } from '@mui/material'
import { ButtonContainer } from 'src/components'
import {
    useCountryContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'

interface BottomButtonProps {
    amount?: number
    onClick?: () => void
    btnText?: string
}

export const QuotationFooter = ({
    amount,
    onClick,
    btnText = 'Next',
}: BottomButtonProps) => {
    const { symbol } = useCountryContext()
    const { setOpenPremiumBreakDialog } = useLifeInsuranceQuotationContext()
    return (
        <ButtonContainer sx={{ pl: 1.5 }}>
            <Stack direction="row" flex={1}>
                <IconButton onClick={() => setOpenPremiumBreakDialog(true)}>
                    <InfoOutlined />
                </IconButton>
                <Stack>
                    <Stack direction="row" gap={0.5}>
                        <Typography
                            display="flex"
                            alignItems="center"
                            gap={1}
                            variant="h6"
                        >
                            {symbol}
                            {amount == null ? ' -' : Math.round(amount / 12)} /
                            M
                        </Typography>
                        <Typography
                            fontSize={11}
                            fontWeight={400}
                            lineHeight={1.8}
                            alignSelf="flex-end"
                        >
                            (inc. taxes)
                        </Typography>
                    </Stack>
                    <Typography variant="body2">Payable Premium</Typography>
                </Stack>
            </Stack>
            <Button
                type="submit"
                onClick={onClick}
                className="button"
                variant="contained"
                size="small"
            >
                {btnText}
            </Button>
        </ButtonContainer>
    )
}
