import { useForm } from 'react-hook-form'
import { labelWithValue, Nullable } from 'src/utilities'

export enum ESmokingStatus {
    nonSmoker = 'non-smoker',
    smoker = 'smoker',
}
export const SmokingStatusOption: Array<labelWithValue<ESmokingStatus>> = [
    {
        label: 'Non-smoker',
        value: ESmokingStatus.nonSmoker,
    },
    {
        label: 'Smoker',
        value: ESmokingStatus.smoker,
    },
]
interface IAddDetailForm {
    smokingStatus: Nullable<ESmokingStatus>
    phone: string
    email: string
}
export const useDetails = () => {
    const form = useForm<IAddDetailForm>({
        defaultValues: {
            smokingStatus: null,
            email: '',
            phone: '',
        },
    })
    return { form }
}
