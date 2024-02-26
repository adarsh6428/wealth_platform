import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { yup } from 'src/utilities'

export const useProfileCertificate = () => {
    const profileCertificateForm = useForm({
        defaultValues: {
            certificates: [
                {
                    name: 'IRDAI Agent Pre-Licensing Certificate',
                    file: '',
                    isRequired: true,
                },
                {
                    name: 'IC-38 Certification',
                    file: '',
                    isRequired: true,
                },
                {
                    name: 'Motor Insurance Agent Exam (MIAE)',
                    file: '',
                    isRequired: true,
                },
            ],
        },
        resolver: yupResolver(
            yup.object().shape({
                certificates: yup.array().of(
                    yup.object().shape({
                        name: yup
                            .string()
                            .required('Certificate name is required'),
                        file: yup.string().required('Please upload a file'),
                        isRequired: yup.boolean(),
                    })
                ),
            })
        ),
    })

    return {
        profileCertificateForm,
    }
}
