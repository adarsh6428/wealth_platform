import { useMemo } from 'react'
import { DynamicKeywordList, ReverseCalcIO } from 'src/utilities'
import { TDynamicFieldType, mapDynamicFieldType } from '../helper'

interface IUseLoadReverseCalc {
    ReverseCalcIO: ReverseCalcIO[]
    DynamicKeywordList: DynamicKeywordList | undefined
}

export const useLoadReverseCalc = ({
    ReverseCalcIO,
    DynamicKeywordList,
}: IUseLoadReverseCalc) => {
    // TODO: need to filter fields from load dynamic fields which are present in load reverse calc

    const reverseCalcFields = useMemo(() => {
        // const ReverseCalcIO = mockData
        console.log({ ReverseCalcIO })

        if (ReverseCalcIO.length) {
            const OutputKeys = ReverseCalcIO[0].Output.split(',')

            const dynkeyInputName = ReverseCalcIO[0].Input
            const inputField = DynamicKeywordList?.Keywords.find(
                ({ KeywordName }) => KeywordName === dynkeyInputName
            )
            // const dynamicOutputFields = [mockOutputField]
            const dynamicOutputFields = DynamicKeywordList?.Keywords.filter(
                ({ KeywordName }) => OutputKeys.includes(KeywordName)
            )

            const outputFields =
                dynamicOutputFields?.map(
                    ({ FieldCaption, FieldType, KeywordName }) => ({
                        fieldType:
                            mapDynamicFieldType[
                                FieldType.toUpperCase() as TDynamicFieldType
                            ] ?? 'text',
                        id: `${KeywordName}`,
                        label: FieldCaption,
                    })
                ) ?? []

            if (inputField && outputFields.length) {
                return [
                    {
                        fieldType:
                            mapDynamicFieldType[
                                inputField.FieldType.toUpperCase() as TDynamicFieldType
                            ] ?? 'text',
                        id: `${inputField.KeywordName}`,
                        label: inputField.FieldCaption,
                    },
                    ...outputFields,
                ]
            }
        }
    }, [DynamicKeywordList?.Keywords, ReverseCalcIO])
    console.log({ reverseCalcFields })

    return reverseCalcFields
}

const mockData = [
    {
        Id: 47,
        ProductId: 12074,
        Input: '@PR_MODALPREM',
        Output: 'DESIRED_INCOME',
        SecondOutput: null,
    },
]

const mockOutputField = {
    ID: 45038,
    ProductId: 12074,
    InputRefScreen: null,
    KeywordName: 'DESIRED_INCOME',
    IsMapped: false,
    FieldType: 'Number',
    FieldCaption: 'Desired Income (for first 5Years)',
    OnlyForUnderwriter: false,
    DefaultValue: null,
    AddedDate: '/Date(1668153291000)/',
    UpdatedDate: '/Date(1668153291000)/',
    ControlType: 'Number',
    HelpText: null,
}
