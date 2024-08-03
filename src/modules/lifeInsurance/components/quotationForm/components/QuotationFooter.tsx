import { InfoOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { IconButton, Stack, Typography } from '@mui/material'
import React from 'react'
import { ButtonContainer } from 'src/components'
import {
    useCountryContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'

interface BottomButtonProps {
    amount?: number
    onClick?: () => void
    btnContent?: React.ReactNode
    loading?: boolean
}

export const QuotationFooter = ({
    amount,
    onClick,
    btnContent = 'Next',
    loading = false,
}: BottomButtonProps) => {
    const { formatCurrency } = useCountryContext()
    const { setOpenPremiumBreakDialog } = useLifeInsuranceQuotationContext()
    return (
        <ButtonContainer sx={{ pl: 1.5 }}>
            <Stack direction="row" flex={1}>
                <IconButton
                    onClick={() => setOpenPremiumBreakDialog(true)}
                    aria-label="Payable Premium Info"
                >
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
                            {amount !== undefined
                                ? formatCurrency(amount, {
                                      notation: 'compact',
                                  })
                                : '-'}
                            / M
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
            <LoadingButton
                loading={loading}
                type="submit"
                onClick={onClick}
                className="button"
                variant="contained"
                // size="small"
            >
                {btnContent}
            </LoadingButton>
        </ButtonContainer>
    )
}
