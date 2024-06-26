import { format } from 'date-fns'
import { PLACEHOLDER_VALUE } from 'src/components'
import { FieldsWithRepeater } from 'src/providers/proposal/constants'
import { ControlTypeEnum, IPForm } from 'src/providers/proposal/types'
import { yup } from '..'

export const getProposalFormSchema = (
    pForm: IPForm[] | undefined,
    hiddenGroups: string[],
    fieldsWithRepeater: string[] = FieldsWithRepeater
) => {
    const form = pForm?.reduce(
        (acc, field) => {
            if (
                !field.ControlType ||
                !fieldsWithRepeater.includes(field.ControlType) ||
                !field.VisibleCondition ||
                (![
                    ControlTypeEnum.Repeater,
                    ControlTypeEnum.RepeaterInGroup,
                ].includes(field.ControlType) &&
                    hiddenGroups.includes(field.ParentId))
            )
                return acc

            const stringSchema = yup
                .string()
                .transform((value) => {
                    if (
                        !value ||
                        value?.toString() === '-1' ||
                        value === PLACEHOLDER_VALUE
                    ) {
                        return null
                    }
                    if (Array.isArray(value)) {
                        return value?.join(',')
                    }
                    return value &&
                        (field.ControlType?.toUpperCase() === 'DOB' ||
                            field.ControlType?.toUpperCase() === 'DATE')
                        ? format(new Date(value), 'dd-MM-yyyy')
                        : value
                })
                // .trim() // TODO: trim DrdPState is not working as it's value is " "
                .when({
                    is: () => field.RequiredFieldCondition,
                    then: (schema) =>
                        schema.required(field.RequiredMessage || ''),
                    otherwise: (schema) => schema.nullable(),
                })
                .test((value, { createError, path }) => {
                    if (
                        !value?.length ||
                        field.ControlType === ControlTypeEnum.Radio
                    )
                        return true
                    if (field.ControlType === ControlTypeEnum.Text) {
                        if (field.MinLength && field.MinLength > value.length) {
                            return createError({
                                path,
                                message: field.MinValueMessage ?? '',
                            })
                        }
                        if (field.MaxLength && field.MaxLength < value.length) {
                            return createError({
                                path,
                                message: field.MaxValueMessage ?? '',
                            })
                        }

                        if (
                            field.RegEx &&
                            !new RegExp(field.RegEx).test(value)
                        ) {
                            return createError({
                                path,
                                message: field.RegexFailedMessage ?? '',
                            })
                        }
                    }

                    return true
                })

            const numberSchema = yup
                .number()
                .transform((value) =>
                    // eslint-disable-next-line no-nested-ternary
                    value === PLACEHOLDER_VALUE
                        ? ''
                        : Number.isNaN(value)
                          ? ''
                          : value
                )
                .typeError('')
                .when({
                    is: () => field.RequiredFieldCondition,
                    then: (schema) =>
                        schema.required(field.RequiredMessage || ''),
                    otherwise: (schema) => schema.nullable(),
                })
                .test((value, { createError, path }) => {
                    if (value == null) return true
                    if (field.ControlType === ControlTypeEnum.Text) {
                        if (
                            field.MinLength &&
                            field.MinLength >= value.toString().length
                        ) {
                            return createError({
                                path,
                                message:
                                    field.MinValueMessage ||
                                    `Minimum length can be ${field.MinLength}`,
                            })
                        }
                        if (
                            field.MaxLength &&
                            field.MaxLength < value.toString().length
                        ) {
                            return createError({
                                path,
                                message:
                                    field.MaxValueMessage ||
                                    `Maximum length can be ${field.MaxLength}`,
                            })
                        }
                    }
                    return true
                })
                .when({
                    is: () =>
                        !Number.isNaN(field.MinValue) && Number(field.MinValue),
                    then: (schema) =>
                        schema.min(
                            Number(Number(field.MinValue) ?? 0),
                            field.MinValueMessage ?? ''
                        ),
                })
                .when({
                    is: () =>
                        !Number.isNaN(field.MaxValue) && Number(field.MaxValue),
                    then: (schema) =>
                        schema.max(
                            Number(Number(field.MaxValue) ?? Infinity),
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

            const objectSchema = yup.object()

            const arraySchema = yup.array().of(objectSchema)

            if (
                field.ControlType === ControlTypeEnum.Repeater ||
                field.ControlType === ControlTypeEnum.RepeaterInGroup
            ) {
                return {
                    ...acc,
                    [field.ControlId]: arraySchema,
                }
            }

            const nonFreeTextSchema = yup
                .string()
                .transform((value) => {
                    if (field.Keyword === 'number') {
                        // eslint-disable-next-line no-nested-ternary
                        return value === PLACEHOLDER_VALUE
                            ? ''
                            : Number.isNaN(value)
                              ? ''
                              : value
                    }
                    if (
                        !value ||
                        value?.toString() === '-1' ||
                        value === PLACEHOLDER_VALUE
                    ) {
                        return null
                    }
                    if (Array.isArray(value)) {
                        return value?.join(',')
                    }
                    return value &&
                        (field.ControlType?.toUpperCase() === 'DOB' ||
                            field.ControlType?.toUpperCase() === 'DATE')
                        ? format(new Date(value), 'dd-MM-yyyy')
                        : value
                })

                .when({
                    is: () => field.RequiredFieldCondition,
                    then: (schema) =>
                        schema.required(field.RequiredMessage || ''),
                    otherwise: (schema) => schema.nullable(),
                })

            if (field.ControlType !== ControlTypeEnum.Text) {
                return {
                    ...acc,
                    [field.ControlId]: nonFreeTextSchema,
                }
            }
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
            | yup.ArraySchema<
                  yup.AnyObject[] | undefined,
                  yup.AnyObject,
                  '',
                  ''
              >
        >
    )
    return yup.object().shape(form ?? {})
}

export type TProposalFormSchema = yup.InferType<
    ReturnType<typeof getProposalFormSchema>
>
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
