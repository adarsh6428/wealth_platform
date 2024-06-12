import { useForm } from 'react-hook-form'
import { useHealthContext } from 'src/providers'
import { IPolicyKeyword, IPolicyKeywordValue } from 'src/utilities'
import { useCustomHealthProductRequest } from '../useHealthData'

export const useCustomiseHealth = () => {
    // TODO: Fix the fields logic
    const { healthProductInput, customHealthProductRequest } =
        useCustomHealthProductRequest()
    const { selectedProductData } = useHealthContext()

    const filteredInputFields = healthProductInput?.PolicyKeyword.filter(
        (keyword) =>
            keyword.IsMapped === false &&
            keyword.KeywordType === 'Aggregate' &&
            (keyword.AddOnsType === null || keyword.AddOnsType === 'NA') &&
            keyword.ControlGivenTo === 'AGNT'
    ) as IPolicyKeyword[]

    const getDependencyValue = (item: string) =>
        healthProductInput?.InputKeywordDefaultValues.find(
            (valueObj) => valueObj.Id === parseInt(item, 10)
        )?.ValueField?.toLowerCase()

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr.some((item) => {
            const dependencyValue = getDependencyValue(item)
            return (
                dependencyValue ===
                selectedProductData?.suggestionName.toLowerCase()
            )
        })

    const filterDependencyFields = filteredInputFields?.filter((field) => {
        if (field.Dependencies === '') {
            return true
        }
        const dependenciesArr = field.Dependencies.split(',')
        return hasMatchingDependency(dependenciesArr)
    })

    const filterKeywordValues = (keywordValues: IPolicyKeywordValue[]) =>
        keywordValues
            .filter((value) => {
                if (value.Dependencies === '') {
                    return true
                }
                const dependenciesArr = value.Dependencies.split(',')
                return hasMatchingDependency(dependenciesArr)
            })
            .sort((a, b) => {
                const numA = parseFloat(a.ValueField)
                const numB = parseFloat(b.ValueField)

                const isNumA = !Number.isNaN(numA)
                const isNumB = !Number.isNaN(numB)

                return isNumA && isNumB ? numA - numB : 0
            })

    const filterDependencyFieldsOptions = filterDependencyFields?.map(
        (field) => ({
            ...field,
            KeywordValues: filterKeywordValues(field.KeywordValues),
        })
    )

    // Addons
    const addOnsData = selectedProductData?.addOns

    const customInputsForm = useForm({
        // TODO: set the default values from API resp
        defaultValues: {
            '@PR_SA': selectedProductData?.sumAssured,
        },
    })

    const isInputsApiLoading =
        customHealthProductRequest.isFetching ||
        customHealthProductRequest.isLoading

    return {
        filteredInputFields: filterDependencyFieldsOptions,
        customInputsForm,
        isInputsApiLoading,
        addOnsData,
    }
}
