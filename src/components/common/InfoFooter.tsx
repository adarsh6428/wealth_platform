import { InfoOutlined } from '@mui/icons-material'
import { Button, IconButton, Stack, Typography } from '@mui/material'
import React from 'react'
import { ButtonContainer } from 'src/components'

interface InfoBottomBarProps {
    title?: React.ReactNode
    unitText?: string
    subtitle?: React.ReactNode
    infoClick?: () => void
    onClick: () => void
    btnContent?: React.ReactNode
    hideBtn?: boolean
}

export const InfoFooter = ({
    title,
    unitText,
    subtitle,
    infoClick,
    onClick,
    btnContent = 'Next',
    hideBtn = false,
}: InfoBottomBarProps) => (
    <ButtonContainer sx={{ pl: 1 }}>
        <Stack direction="row" gap={0.5} flex={1}>
            <IconButton onClick={infoClick}>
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
                        {title}
                    </Typography>
                    <Typography
                        fontSize={11}
                        fontWeight={400}
                        lineHeight={1.8}
                        alignSelf="flex-end"
                    >
                        {unitText}
                    </Typography>
                </Stack>
                <Typography variant="body2">{subtitle}</Typography>
            </Stack>
        </Stack>
        {!hideBtn && (
            <Button
                sx={{ flex: 0.5 }}
                type="submit"
                onClick={onClick}
                className="button"
                variant="contained"
                size="small"
            >
                {btnContent}
            </Button>
        )}
    </ButtonContainer>
)
