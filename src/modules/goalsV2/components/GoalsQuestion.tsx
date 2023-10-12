import { useFormContext } from 'react-hook-form'
import {
    BaseChildFields,
    BaseChildMarriageFields,
    ChildrenEducationFields,
    ChildrenMarriageFields,
    SingleChildEducationFields,
    SingleChildMarriageFields,
} from '../goals.constants'
import { GenericGoalQuestions } from './GenericGoalQuestions'

export const ChildrenEducation = () => {
    const { watch } = useFormContext()
    const count = Number(watch('CE.count') ?? 0)
    const fieldsToShow = () => {
        switch (count) {
            case 1:
                return [...BaseChildFields, ...SingleChildEducationFields]
            case 2:
                return [...BaseChildFields, ...ChildrenEducationFields]
            default:
                return BaseChildFields
        }
    }
    const fields = fieldsToShow()
    return <GenericGoalQuestions fields={fields} />
}

export const ChildrenMarriage = () => {
    const { watch } = useFormContext()
    const count = Number(watch('CM.count') ?? 0)
    const fieldsToShow = () => {
        switch (count) {
            case 1:
                return [
                    ...BaseChildMarriageFields,
                    ...SingleChildMarriageFields,
                ]
            case 2:
                return [...BaseChildMarriageFields, ...ChildrenMarriageFields]
            default:
                return BaseChildMarriageFields
        }
    }
    const fields = fieldsToShow()
    return <GenericGoalQuestions fields={fields} />
}
