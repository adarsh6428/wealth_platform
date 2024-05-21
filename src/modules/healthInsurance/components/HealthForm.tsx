import { yupResolver } from '@hookform/resolvers/yup'
import { useTheme } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { Outlet } from 'react-router-dom'
import { healthFormSetup } from 'src/utilities/validation/health.resolver'

export const HealthForm = () => {
    const theme = useTheme()
    const form = useForm({
        resolver: yupResolver(healthFormSetup),
    })

    return (
        <FormProvider {...form}>
            <Outlet />
        </FormProvider>
    )
}
