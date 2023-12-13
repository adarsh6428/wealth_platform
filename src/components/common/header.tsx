import { ArrowBack } from '@mui/icons-material'
import { Box, IconButton, Stack, Typography } from '@mui/material'
import React from 'react'

export interface IHeaderProps {
    disableBack?: boolean
    centerAligned?: boolean
    options?: {
        icon?: {
            primary?: React.ReactNode
            secondary: React.ReactNode
        }

        iconAction?: {
            primary?: () => void
            secondary?: () => void
        }
        text: {
            title: string
            subtitle?: string
        }
    }
}
export const Header: React.FC<IHeaderProps> = ({
    disableBack = false,
    centerAligned = true,
    options,
}) => (
    <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        textAlign={centerAligned ? 'center' : 'start'}
        bgcolor="common.black"
        padding="5px"
        position="sticky"
        top={0}
        zIndex={100}
    >
        {!disableBack && (
            <IconButton onClick={options?.iconAction?.primary}>
                {options?.icon?.primary ?? <ArrowBack />}
            </IconButton>
        )}
        <Stack
            padding={1}
            alignItems={disableBack ? 'flex-start' : 'center'}
            maxWidth="80%"
        >
            <Typography
                sx={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '100%',
                }}
                variant="h6"
            >
                {options?.text?.title}
            </Typography>
            <Typography
                sx={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '100%',
                }}
                variant="body2"
                fontSize={11}
            >
                {options?.text?.subtitle}
            </Typography>
        </Stack>
        {options?.icon ? (
            <IconButton onClick={options?.iconAction?.secondary}>
                {options?.icon.secondary}
            </IconButton>
        ) : (
            <Box width="10%" />
        )}
    </Stack>
)
