import { yupResolver } from '@hookform/resolvers/yup'
import { FormProvider, useForm } from 'react-hook-form'
import { Outlet } from 'react-router-dom'
import { healthFormSetup } from 'src/utilities/validation/health.resolver'
import { insureGroup } from '../health.constants'

export const HealthForm = () => {
    const form = useForm({
        defaultValues: {
            insurerMemberGroup: insureGroup,
        },
        resolver: yupResolver(healthFormSetup),
    })

    return (
        <FormProvider {...form}>
            <Outlet />
        </FormProvider>
    )
}
