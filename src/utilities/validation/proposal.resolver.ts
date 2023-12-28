import { FieldTypeArray } from 'src/providers/proposal/constants'
import { IPForm } from 'src/providers/proposal/types'
import { yup } from '..'

export const getProposalFormSchema = (pForm: IPForm[] | undefined) => {
    const form = pForm?.reduce(
        (acc, field) => {
            if (
                !field.ControlType ||
                !FieldTypeArray.includes(field.ControlType) ||
                !field.VisibleCondition
            )
                return acc

            const stringSchema = yup
                .string()
                .typeError('')
                .when({
                    is: () => field.RequiredFieldCondition === 1,
                    then: (schema) => schema.required('Required field'),
                    otherwise: (schema) => schema.nullable(),
                })
                .when({
                    is: () => field.MinLength == null,
                    then: (schema) =>
                        schema.min(
                            field.MinLength ?? 0,
                            field.MinValueMessage ?? ''
                        ),
                })
                .when({
                    is: () => field.MaxLength == null,
                    then: (schema) =>
                        schema.max(
                            field.MaxLength ?? 0,
                            field.MaxValueMessage ?? ''
                        ),
                })
                .when({
                    is: () => field.RegEx == null,
                    then: (schema) =>
                        schema.matches(
                            new RegExp(field.RegEx ?? '.*'),
                            field.RegexFailedMessage ?? 'Invalid value'
                        ),
                })

            const numberSchema = yup
                .number()
                .typeError('')
                .when({
                    is: () => field.RequiredFieldCondition === 1,
                    then: (schema) => schema.required('Required field'),
                    otherwise: (schema) => schema.nullable(),
                })
                .when({
                    is: () => field.MinLength == null,
                    then: (schema) =>
                        schema.min(
                            field.MinLength ?? 0,
                            field.MinValueMessage ?? ''
                        ),
                })
                .when({
                    is: () => field.MaxLength == null,
                    then: (schema) =>
                        schema.max(
                            field.MaxLength ?? 0,
                            field.MaxValueMessage ?? ''
                        ),
                })
                .test((value, { createError }) => {
                    if (value == null) return true
                    if (
                        field.MinLength != null &&
                        field.MinLength > value.toString().length
                    ) {
                        return createError({
                            path: field.ControlId,
                            message: `Minimum length can be ${field.MinLength}`,
                        })
                    }
                    if (
                        field.MaxLength != null &&
                        field.MaxLength < value.toString().length
                    ) {
                        return createError({
                            path: field.ControlId,
                            message: `Maximum length can be ${field.MaxLength}`,
                        })
                    }
                    return true
                })
                .when({
                    is: () => field.MinValue == null,
                    then: (schema) =>
                        schema.min(
                            Number(field.MinValue ?? 0),
                            field.MinValueMessage ?? ''
                        ),
                })
                .when({
                    is: () => field.MaxValue == null,
                    then: (schema) =>
                        schema.max(
                            Number(field.MaxValue ?? Infinity),
                            field.MaxValueMessage ?? ''
                        ),
                })
                .when({
                    is: () => field.RegEx == null,
                    then: (schema) =>
                        schema.test(
                            'Regex',
                            field.RegexFailedMessage ?? 'Invalid value',
                            (value) =>
                                new RegExp(field.RegEx ?? '.*').test(
                                    value?.toString() ?? ''
                                )
                        ),
                })

            return {
                ...acc,
                [field.ControlId]:
                    field.Keyword === 'number' ? numberSchema : stringSchema,
            }
        },
        {} as Record<
            string,
            | yup.StringSchema<string | undefined>
            | yup.NumberSchema<number | undefined>
        >
    )
    return yup.object().shape(form ?? {})
}
// export const getProposalFormSchema = (pForm: IPForm[] | undefined) =>
//     yup.lazy((value: Record<string, string | number>) => {
//         if (value && pForm) {
//             const newEntries = Object.entries(value).reduce(
//                 (acc, [key, val]) => {
//                     const field = pForm.find((f) => f.ControlId === key)
//                     return {
//                         ...acc,
//                         [key]: yup
//                             .string()
//                             .when({
//                                 is: () => field?.RequiredFieldCondition === 1,
//                                 then: (schema) =>
//                                     schema.required('Required field'),
//                             })
//                             .when({
//                                 is: () => field?.MinLength == null,
//                                 then: (schema) =>
//                                     schema.min(
//                                         field?.MinLength ?? 0,
//                                         field?.MinValueMessage ?? ''
//                                     ),
//                             })
//                             .when({
//                                 is: () => field?.MaxLength == null,
//                                 then: (schema) =>
//                                     schema.min(
//                                         field?.MaxLength ?? 0,
//                                         field?.MaxValueMessage ?? ''
//                                     ),
//                             })
//                             // .min(field?.MinLength)
//                             // .max(field?.MaxLength)
//                             .matches(
//                                 new RegExp(field?.RegEx ?? '.*'),
//                                 field?.RegexFailedMessage ?? 'Invalid value'
//                             ),
//                     }
//                 },
//                 // eslint-disable-next-line @typescript-eslint/no-explicit-any
//                 {} as Record<string, any>
//             )
//             return yup.object().shape(newEntries)
//         }
//         return yup.object().shape({})
//     })
