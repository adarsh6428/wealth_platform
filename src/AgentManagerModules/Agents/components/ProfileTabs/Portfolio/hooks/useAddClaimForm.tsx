import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { yup } from 'src/utilities'

export const useAddClaimForm = () => {
    const claimForm = useForm({
        defaultValues: {
            causeOfDeath: '',
            nameOfNominee: '',
            relationshipWithInsured: '',
            phoneNumberNominee: '',
        },
        resolver: yupResolver(
            yup.object({
                causeOfDeath: yup.string(),
                nameOfNominee: yup.string().required(),
                relationshipWithInsured: yup.string().required(),
                phoneNumberNominee: yup.string().required(),
            })
        ),
    })

    const onClaimFormSubmit = claimForm.handleSubmit((data) => {
        console.log(data)
    })

    return {
        claimForm,
        onClaimFormSubmit,
    }
}
