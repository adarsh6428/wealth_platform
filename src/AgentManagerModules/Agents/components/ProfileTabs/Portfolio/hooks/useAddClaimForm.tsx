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
                nameOfNominee: yup
                    .string()
                    .required(
                        'Name of Nominee is Required is a required field'
                    ),
                relationshipWithInsured: yup
                    .string()
                    .required('Relationship With Insured is a required field'),
                phoneNumberNominee: yup
                    .string()
                    .required('Phone Number of Nominee is a required field'),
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
