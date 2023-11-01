import { ArrowBack } from '@mui/icons-material'
import { Box, IconButton, Stack, Typography } from '@mui/material'
import React from 'react'

interface IHeaderProps {
    disableBack?: boolean
    centerAligned?: boolean
    options?: {
        icon?: React.ReactNode

        iconAction: {
            back?: () => void
            info?: () => void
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
        padding="5px !important"
        position="sticky"
        top={0}
        zIndex={100}
    >
        {!disableBack && (
            <IconButton onClick={options?.iconAction?.back}>
                <ArrowBack />
            </IconButton>
        )}
        <Stack padding={1}>
            <Typography variant="h6">{options?.text?.title}</Typography>
            <Typography variant="body2" fontSize={11}>
                {options?.text?.subtitle}
            </Typography>
        </Stack>
        {options?.icon ? (
            <IconButton onClick={options?.iconAction?.info}>
                {options?.icon}
            </IconButton>
        ) : (
            <Box width="10%" />
        )}
    </Stack>
)
