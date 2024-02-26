import { yupResolver } from '@hookform/resolvers/yup'
import { Box, Button, Stack, styled } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { DropDown } from 'src/components'
import { yup } from 'src/utilities'

export const ProspectFunnelFilters = () => {
    const form = useForm({
        resolver: yupResolver(
            yup.object({
                stage: yup.string(),
                date: yup.string(),
                source: yup.string(),
            })
        ),
        defaultValues: {
            stage: '',
            date: '',
            source: '',
        },
    })

    return (
        <ProspectFunnelFilterStyles>
            <FormProvider {...form}>
                <DropDown
                    label="Stage"
                    name="stage"
                    placeholder="Select Stage"
                    options={[
                        {
                            label: '1',
                            value: 'stage1',
                        },
                        {
                            label: '2',
                            value: 'stage2',
                        },
                        {
                            label: '3',
                            value: 'stage3',
                        },
                    ]}
                />
                <DropDown
                    label="Date"
                    name="date"
                    placeholder="Select Date"
                    options={[
                        {
                            label: '1',
                            value: 'date1',
                        },
                        {
                            label: '2',
                            value: 'date2',
                        },
                        {
                            label: '3',
                            value: 'date3',
                        },
                    ]}
                />

                <DropDown
                    label="Source"
                    name="source"
                    placeholder="Select Source"
                    options={[
                        {
                            label: '1',
                            value: 'source1',
                        },
                        {
                            label: '2',
                            value: 'source2',
                        },
                        {
                            label: '3',
                            value: 'source3',
                        },
                    ]}
                />
            </FormProvider>
            <Stack className="footer-buttons">
                <Button className="btn" variant="text">
                    Reset Filters
                </Button>
                <Button className="btn" variant="contained">
                    See Results
                </Button>
            </Stack>
        </ProspectFunnelFilterStyles>
    )
}

const ProspectFunnelFilterStyles = styled(Box)(({ theme }) => ({
    '.footer-buttons': {
        background: theme.palette.common.black,
        gap: theme.spacing(1.5),
        bottom: 0,
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        alignItems: 'center',
        flexDirection: 'row',
        position: 'fixed',
        justifyContent: 'center',
        marginTop: 0,
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            justifyContent: 'flex-end',
            marginTop: theme.spacing(2),
        },
        '& .btn': {
            flex: 1,
            fontSize: 14,
            color: theme.palette.common.white,
        },
    },
}))
