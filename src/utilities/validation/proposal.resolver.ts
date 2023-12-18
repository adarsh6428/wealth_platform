import { IPForm } from 'src/providers/proposal/types'
import { yup } from '..'

export const getProposalFormSchema = (pForm: IPForm[] | undefined) =>
    yup.lazy((value: Record<string, string | number>) => {
        if (value && pForm) {
            const newEntries = Object.entries(value).reduce(
                (acc, [key, value]) => {
                    const field = pForm.find((f) => f.ControlId === value)
                    return {
                        ...acc,
                        [key]: yup
                            .string()
                            .when({
                                is: () => field?.RequiredFieldCondition === 1,
                                then: (schema) =>
                                    schema.required('Required field'),
                            })
                            .when({
                                is: () => field?.MinLength !== undefined,
                                then: (schema) =>
                                    schema.min(
                                        field?.MinLength ?? 0,
                                        field?.MinValueMessage ?? ''
                                    ),
                            })
                            .when({
                                is: () => field?.MaxLength !== undefined,
                                then: (schema) =>
                                    schema.min(
                                        field?.MaxLength ?? 0,
                                        field?.MaxValueMessage ?? ''
                                    ),
                            })
                            // .min(field?.MinLength)
                            // .max(field?.MaxLength)
                            .matches(
                                new RegExp(field?.RegEx ?? '.*'),
                                field?.RegexFailedMessage ?? 'Invalid value'
                            ),
                    }
                },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                {} as Record<string, any>
            )
            return yup.object().shape(newEntries)
        }
        return yup.object().shape({})
    })
