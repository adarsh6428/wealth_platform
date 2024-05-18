import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { addClaimFormSchema } from 'src/utilities'

export const useAddClaimForm = () => {
    const claimForm = useForm({
        defaultValues: {
            causeOfDeath: '',
            nameOfNominee: '',
            relationshipWithInsured: '',
            phoneNumberNominee: '',
        },
        resolver: yupResolver(addClaimFormSchema),
    })

    const onClaimFormSubmit = claimForm.handleSubmit((data) => {
        console.log(data)
    })

    return {
        claimForm,
        onClaimFormSubmit,
    }
}
