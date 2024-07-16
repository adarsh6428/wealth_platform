import { ICurrentSelectedOptionsWithId, Nullable } from '../types'

export const updateDependencyArr = (
    fieldName: string,
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>,
    OptionId: number
) => {
    const currentFieldsArr = currentSelectedOptionsKeywordId?.map(
        (item) => item.field
    )
    if (currentFieldsArr?.includes(fieldName)) {
        const filteredArr = currentSelectedOptionsKeywordId?.filter(
            (item) => item.field !== fieldName
        )
        const updatedArr = [
            ...(filteredArr ?? []),
            { field: fieldName, id: OptionId },
        ]
        return updatedArr
    }
    const filteredArr = currentSelectedOptionsKeywordId?.filter(
        (item) => item.field !== fieldName
    )
    const updatedArr = [
        ...(filteredArr ?? []),
        { field: fieldName, id: OptionId },
    ]
    return updatedArr
}
