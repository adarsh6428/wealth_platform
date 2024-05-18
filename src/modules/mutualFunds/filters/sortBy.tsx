import { Close } from '@mui/icons-material'
import { Dialog, IconButton, Stack, Typography, useTheme } from '@mui/material'
import { useCallback } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { RadioButtons } from 'src/components'
import { ISortOptionsProps } from 'src/utilities'
import { sortOptions } from '..'

export const SortBy = ({
    showSortOptions,
    setShowSortOptions,
}: ISortOptionsProps) => {
    const theme = useTheme()
    const [searchParam, setSearchParam] = useSearchParams()
    const form = useForm<{ sortBy: string }>({
        defaultValues: {
            sortBy: searchParam.get('sortBy') ?? 'returns',
        },
    })

    const applySortByOptions = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>, value: string) => {
            const params = new URLSearchParams(searchParam)
            params.set('sortBy', value)
            setSearchParam(params, { replace: true })
            setShowSortOptions(false)
            form.setValue('sortBy', value)
        },
        [searchParam, setSearchParam, form, setShowSortOptions]
    )

    return (
        <Dialog
            open={showSortOptions}
            PaperProps={{
                sx: {
                    position: 'absolute',
                    bottom: 0,
                    borderRadius: 4,
                    width: '90%',
                    backgroundColor: theme.palette.background.paper,
                },
            }}
        >
            <Stack p={2} gap={2}>
                <FormProvider {...form}>
                    <Stack direction="row" justifyContent="space-between">
                        <Typography variant="h4" fontWeight={800}>
                            Sort By
                        </Typography>
                        <IconButton onClick={() => setShowSortOptions(false)}>
                            <Close />
                        </IconButton>
                    </Stack>
                    <RadioButtons
                        onChange={applySortByOptions}
                        label=""
                        options={sortOptions}
                        divider
                        variant="light"
                        name="sortBy"
                        sx={{
                            padding: 0,
                            '.css-1if9i2p-MuiButtonBase-root-MuiRadio-root ': {
                                padding: '2px 10px 2px 0px',
                            },
                        }}
                    />
                </FormProvider>
            </Stack>
        </Dialog>
    )
}
