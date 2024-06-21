import { useCallback, useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { DynamicKeywordList, ReverseCalcIO } from 'src/utilities'
import { IGenericInsuranceField } from '../types'

interface IUseLoadDynamicField {
    form: UseFormReturn
    dynamicKeywordList?: DynamicKeywordList
    reverseCalcFields: ReverseCalcIO[]
}
export const useLoadDynamicField = ({
    form,
    dynamicKeywordList,
    reverseCalcFields,
}: IUseLoadDynamicField) => {
    const [dynamicFields, setDynamicFields] = useState<
        IGenericInsuranceField[]
    >([])
    const LoadDynamicField = useCallback(() => {
        const data = dynamicKeywordList
        const json = data?.Keywords ?? []
        const listval = data?.ListVals
        // const genderselected = form.getValues('ddlLI_GENDER')

        const extrakwds = [
            '@Occupation_Extra_Spouse',
            '@Resident_Extra_Spouse',
            '@Sport_Extra_Spouse',
            '@Other_Extra_Spouse',
            '@Occupation_Extra_morbidity',
            '@Resident_Extra_Morbidity',
            '@Sport_Extra_Morbidity',
            '@Other_Extra_Morbidity',
            '@AGE_EXTRA_MORBIDITY',
            '@EMR_RATE_SPOUSE',
            '@AGE_EXTRA_SPOUSE',
            '@Extra_Morbidity',
        ]
        const underwritingkwds = [
            '@emr_rate',
            '@Occupation_Extra',
            '@Resident_Extra',
            '@Sport_Extra',
            '@Other_Extra',
        ]
        // form.setValue('HdnCompanyId', JSON.stringify(json))
        const reverseCalcFieldName = reverseCalcFields?.reduce(
            (acc: string[], { Input, Output }) => {
                acc.push(Input)
                acc.push(Output)
                return acc
            },
            []
        )
        const fields = json
            .filter(
                ({ OnlyForUnderwriter, IsMapped, KeywordName }) =>
                    !OnlyForUnderwriter && !IsMapped
            )
            .filter(
                ({ KeywordName }) => !reverseCalcFieldName.includes(KeywordName)
            )
            .map(
                ({
                    KeywordName: KeywordNameWithSymbol,
                    FieldType,
                    FieldCaption,
                }) => {
                    // const KeywordName = KeywordNameWithSymbol.replace('@', '')
                    // If IsMapped == false then rendered products fields
                    if (FieldType.toUpperCase() === 'CHECKBOX') {
                        // FieldType is Checkbox
                        return {
                            fieldType: 'checkbox',
                            id: KeywordNameWithSymbol,
                            label: FieldCaption,
                        }
                    }
                    if (FieldType.toUpperCase() === 'RADIO') {
                        // FieldType is Radio
                        const val = listval?.Values.find(
                            ({ Keyword }) =>
                                Keyword.toUpperCase() ===
                                KeywordNameWithSymbol.toUpperCase()
                        )
                        const options = val
                            ? Object.entries(val).map(
                                  ([value, label]: [
                                      string | number,
                                      string,
                                  ]) => ({
                                      label,
                                      value,
                                  })
                              )
                            : // TODO: Radios do not have options
                              ['Yes', 'No'].map((item, index) => ({
                                  label: item,
                                  value: index,
                              }))
                        return {
                            fieldType: 'radio',
                            id: KeywordNameWithSymbol,
                            label: FieldCaption,
                            options,
                        }
                    }
                    if (
                        FieldType.toUpperCase() === 'DROPDOWN' ||
                        FieldType.toUpperCase() === 'LIST' // added list to dropdowns
                    ) {
                        // FieldType is Select
                        const val = listval?.Values.find(
                            ({ Keyword }) =>
                                Keyword.toUpperCase() ===
                                KeywordNameWithSymbol.toUpperCase()
                        )?.valuePair
                        const options = Object.entries(val ?? {}).map(
                            ([value, label]: [string | number, string]) => ({
                                label,
                                value,
                            })
                        )
                        return {
                            fieldType: 'dropdown',
                            id: KeywordNameWithSymbol,
                            label: FieldCaption,
                            options,
                        }
                    }
                    if (FieldType.toUpperCase() === 'DOB') {
                        // FieldType is DOB
                        return {
                            fieldType: 'dob',
                            id: KeywordNameWithSymbol,
                            label: FieldCaption,
                        }
                    }
                    if (FieldType.toUpperCase() === 'DATE') {
                        // FieldType is DATE
                        return {
                            fieldType: 'date',
                            id: KeywordNameWithSymbol,
                            label: FieldCaption,
                        }
                    }
                    if (FieldType.toUpperCase() === 'NUMBER') {
                        // FieldType is NUMBER
                        return {
                            fieldType: 'number',
                            id: KeywordNameWithSymbol,
                            label: FieldCaption,
                        }
                    }
                    if (FieldType.toUpperCase() === 'TOGGLE') {
                        // FieldType is checkbox
                        return {
                            fieldType: 'checkbox',
                            id: KeywordNameWithSymbol,
                            label: FieldCaption,
                        }
                    }
                    return {
                        fieldType: 'text',
                        id: KeywordNameWithSymbol,
                        label: FieldCaption,
                    }
                }
            )
        setDynamicFields(fields)
    }, [dynamicKeywordList, reverseCalcFields])

    return { LoadDynamicField, dynamicFields }
}
