import { InfoOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { IconButton, Stack, Typography } from '@mui/material'
import React from 'react'
import { ButtonContainer } from 'src/components'

interface InfoBottomBarProps {
    title?: React.ReactNode
    unitText?: string
    subtitle?: React.ReactNode
    infoClick?: () => void
    onClick: () => void
    btnContent?: React.ReactNode
    loading?: boolean
}

export const InfoBottomBar = ({
    title,
    unitText,
    subtitle,
    infoClick,
    onClick,
    loading = false,
    btnContent = 'Next',
}: InfoBottomBarProps) => (
    <ButtonContainer sx={{ pl: 1 }}>
        <Stack direction="row" gap={0.5} flex={1}>
            <IconButton onClick={infoClick} aria-label="info-outline">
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
                <Typography
                    variant="body2"
                    sx={{
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                        overflow: 'hidden',
                        width: '190px',
                    }}
                >
                    {subtitle}
                </Typography>
            </Stack>
        </Stack>
        <LoadingButton
            loading={loading}
            sx={{ flex: 0.5 }}
            type="submit"
            onClick={onClick}
            className="button"
            variant="contained"
            size="small"
        >
            {btnContent}
        </LoadingButton>
    </ButtonContainer>
)
