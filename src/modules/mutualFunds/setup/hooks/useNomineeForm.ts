import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { TNomineeSchema, nomineeSchema } from 'src/utilities'

export const useNomineeForm = (nominee?: TNomineeSchema) => {
    const nomineeForm = useForm<TNomineeSchema>({
        resolver: yupResolver(nomineeSchema),
        defaultValues: {
            share: 1,
            isActive: true,
            guardianPan: null,
            ...nominee,
            dob: nominee?.dob ? new Date(nominee?.dob) : new Date(),
        },
    })
    return { nomineeForm }
}
