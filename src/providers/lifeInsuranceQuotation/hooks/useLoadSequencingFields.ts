import { useMemo } from 'react'
import { FieldsSequence } from 'src/utilities'
import { IGenericInsuranceField } from '../types'

interface IUseLoadSequencingFields {
    fieldsSequence: FieldsSequence[]
    fieldsToSort: IGenericInsuranceField[]
}
export const useLoadSequencingFields = ({
    fieldsSequence,
    fieldsToSort,
}: IUseLoadSequencingFields) => {
    const sequencedFields = useMemo(() => {
        const seqWithId = fieldsSequence.map((field) => {
            const friendlyFieldType = field.FieldType.toUpperCase()

            switch (friendlyFieldType) {
                case 'OPTION':
                    return {
                        ...field,
                        id: 'ddlOpt'.concat(`${Number(field.FieldId) - 1}`),
                    }
                case 'INPUTKEYWORD':
                    return {
                        ...field,
                        id: 'dyn'.concat(field.FieldId?.replace('@', '') ?? ''),
                    }
                case 'PT':
                    return {
                        ...field,
                        id: 'ddlPT',
                    }
                case 'PPT':
                    return {
                        ...field,
                        id: 'ddlPPT',
                    }
                case 'MODE':
                    return {
                        ...field,
                        id: 'dynInput_Mode',
                    }

                default:
                    return { ...field, id: field.FieldId }
            }
        })
        const sequencedFields = fieldsToSort.sort((a, b) => {
            const x = seqWithId.find(({ id }) => id === a.id)?.SequenceNo ?? 999
            const y = seqWithId.find(({ id }) => id === b.id)?.SequenceNo ?? 999
            return x - y
        })
        console.log({ sequencedFields })
        return sequencedFields
    }, [fieldsSequence, fieldsToSort])
    return sequencedFields
}
