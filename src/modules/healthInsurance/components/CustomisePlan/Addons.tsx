import {
    Box,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { PLACEHOLDER_VALUE } from 'src/components'
import {
    ICurrentSelectedOptionsWithId,
    IInputKeywordDefaultValues,
    IKeyValue,
    IPolicyKeyword,
    IPolicyKeywordValue,
    Nullable,
    decodeUnicode,
    getKeyValue,
    updateDependencyArr,
} from 'src/utilities'
import { DrawInput } from '.'

const getControlType = (field: IPolicyKeyword) => {
    const controlType = field.KeywordValues.every(
        (option: { ValueField: string }) =>
            option.ValueField === 'Y' || option.ValueField === 'N'
    )
        ? 'YesNo'
        : (field.ControlType as
              | 'Dropdown'
              | 'Number'
              | 'DOB'
              | 'Text'
              | 'Radio')

    return controlType
}

const RenderInputs = ({
    addOnName,
    subChildAddonFields,
    currentSelectedOptionsKeywordId,
    setCurrentSelectedOptionsKeywordId,
    InputKeywordDefaultValues,
}: {
    addOnName: string
    subChildAddonFields: Nullable<IPolicyKeyword[]>
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>
    setCurrentSelectedOptionsKeywordId: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedOptionsWithId[]>>
    >
    InputKeywordDefaultValues: Nullable<IInputKeywordDefaultValues[]>
}) => {
    const form = useFormContext()
    const { watch, unregister } = useFormContext()

    const handleFieldOnChange = (fieldName: string) => {
        const OptionValue = watch(fieldName)

        // make helper function
        const OptionId =
            InputKeywordDefaultValues?.find(
                (item) =>
                    item.Keyword === fieldName &&
                    item.ValueField === OptionValue
            )?.Id ?? -1

        const updatedArr =
            updateDependencyArr(
                fieldName,
                currentSelectedOptionsKeywordId,
                OptionId
            ) ?? []

        // Reset the sub dependent fields
        const currentSelectedObj = updatedArr.find(
            (item) => item.field === fieldName
        )
        const childDependentFields = subChildAddonFields?.filter((field) =>
            field.KeywordValues?.some((option) =>
                option.Dependencies?.split(',').includes(
                    currentSelectedObj?.id.toString() ?? 'fallback'
                )
            )
        )
        childDependentFields?.forEach((field) => unregister(field.Keyword))

        // Update the arr with InputKeywordDefaultValues
        setCurrentSelectedOptionsKeywordId(updatedArr)
    }

    const hasMatchingDependency = useCallback(
        (dependenciesArr: string[]) =>
            dependenciesArr?.some((item) =>
                currentSelectedOptionsKeywordId
                    ?.map((item) => item.id)
                    ?.includes(parseInt(item, 10))
            ),
        [currentSelectedOptionsKeywordId]
    )

    const cleanFields = subChildAddonFields?.filter((field) => {
        if (field.Dependencies === '' || field.Dependencies === null) {
            return true // include the field if Dependencies is empty
        }
        const dependenciesArr = field.Dependencies?.split(',')

        return hasMatchingDependency(dependenciesArr)
    })

    if (subChildAddonFields?.length !== cleanFields?.length) {
        const difference = subChildAddonFields?.filter(
            (obj2) =>
                !cleanFields?.some((obj1) => obj1.Keyword === obj2.Keyword)
        )
        difference?.forEach((field) => {
            if (watch(field.Keyword)) {
                unregister(field.Keyword)
            }
        })
    }

    const sortedFields = subChildAddonFields?.sort(
        (a, b) => a.Sequence - b.Sequence
    )

    return (
        <Stack gap={1}>
            {sortedFields?.map((field) => {
                const options = field.KeywordValues?.reduce(
                    (uniqueObjects, currentObject) => {
                        const isDuplicate = uniqueObjects.some(
                            (obj) => obj.ValueField === currentObject.ValueField
                        )
                        if (!isDuplicate) {
                            uniqueObjects.push(currentObject)
                        }
                        return uniqueObjects
                    },
                    [] as IPolicyKeywordValue[]
                )

                return (
                    <DrawInput
                        key={field.Keyword}
                        type={getControlType(field)}
                        label={field.FieldCaption}
                        options={options
                            ?.filter((option) => {
                                if (
                                    option.Dependencies === '' ||
                                    option.Dependencies === null
                                ) {
                                    return true // include the field if Dependencies is empty
                                }
                                const dependenciesArr =
                                    option.Dependencies?.split(',')

                                return hasMatchingDependency(dependenciesArr)
                            })
                            .map((option) => ({
                                label: option.TextField,
                                value: option.ValueField,
                            }))}
                        required={form.watch(addOnName) === 'Y'}
                        fieldName={field.Keyword}
                        handleFieldOnChange={handleFieldOnChange}
                    />
                )
            })}
        </Stack>
    )
}

const InputFieldsSection = ({
    field,
    currentAddon,
    filterChildAddOnsFields,
    currentSelectedOptionsKeywordId,
    setCurrentSelectedOptionsKeywordId,
    InputKeywordDefaultValues,
    defaultValues,
}: {
    field: IPolicyKeyword
    currentAddon: Nullable<IKeyValue>
    filterChildAddOnsFields: Nullable<IPolicyKeyword[]>
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>
    setCurrentSelectedOptionsKeywordId: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedOptionsWithId[]>>
    >
    InputKeywordDefaultValues: Nullable<IInputKeywordDefaultValues[]>
    defaultValues: Nullable<IKeyValue[]>
}) => {
    const form = useFormContext()
    const addOnFieldName = field.Keyword

    const subChildAddonFields = filterChildAddOnsFields?.filter(
        (field) => field.ParentControl === addOnFieldName
    )

    if (form.watch(addOnFieldName) === 'N') {
        subChildAddonFields?.forEach((field) => {
            const keywordValue = form.watch(field.Keyword)
            if (keywordValue !== undefined && keywordValue !== null) {
                form.unregister(field.Keyword)
            }
        })
    }

    const handleCheckboxChange = (val: boolean) => {
        if (val) {
            form.setValue(addOnFieldName, 'Y', { shouldDirty: true })
            // set the radiobuttons as false on inital rider select
            subChildAddonFields?.forEach((item) => {
                const options = item.KeywordValues?.map(
                    (options) => options.ValueField
                )
                const defaultValue =
                    getKeyValue(defaultValues ?? [], item.Keyword) ??
                    PLACEHOLDER_VALUE

                const isIncluded = options?.includes(defaultValue)

                if (isIncluded) {
                    form.setValue(item.Keyword, defaultValue)
                } else {
                    const values = form.getValues()
                    form.unregister(item.Keyword as keyof typeof values)
                }
            })
        } else {
            form.setValue(addOnFieldName, 'N', { shouldDirty: true })

            // reset the selected rider fields
            const values = form.getValues()
            subChildAddonFields?.forEach((item) =>
                form.unregister(item.Keyword as keyof typeof values)
            )
        }
    }

    return (
        <>
            <Stack className="card-checkbox-grid" alignItems="flex-start">
                <FormControlLabel
                    control={
                        <Checkbox
                            color="secondary"
                            id={`addOn-${currentAddon?.key.replace(/\s+/g, '')}`}
                            checked={form.watch(addOnFieldName) === 'Y'}
                            onChange={(e, val) => {
                                handleCheckboxChange(val)
                            }}
                        />
                    }
                    // {...form.register(addOnFieldName)}
                    checked={form.watch(addOnFieldName) === 'Y'}
                    sx={{
                        '& .MuiButtonBase-root': {
                            color: 'common.white',
                        },
                    }}
                    label={undefined}
                />
                <Typography variant="body2" className="price-text">
                    TO BE CALCULATED
                </Typography>
            </Stack>
            <label htmlFor={`addOn-${currentAddon?.key.replace(/\s+/g, '')}`}>
                <Typography variant="body1" fontWeight={700}>
                    {decodeUnicode(currentAddon?.key ?? '')}
                </Typography>
                <Typography variant="body2" fontWeight={400} mt={0.5}>
                    {decodeUnicode(currentAddon?.value ?? '')}
                </Typography>
            </label>
            {(subChildAddonFields?.length ?? 0) > 0 &&
                form.watch(addOnFieldName) === 'Y' &&
                RenderInputs({
                    addOnName: addOnFieldName,
                    subChildAddonFields: subChildAddonFields ?? null,
                    currentSelectedOptionsKeywordId:
                        currentSelectedOptionsKeywordId ?? null,
                    setCurrentSelectedOptionsKeywordId,
                    InputKeywordDefaultValues,
                })}
        </>
    )
}

export const Addons = ({
    filterAddonsFields,
    addOnsData,
    filterChildAddOnsFields,
    currentSelectedOptionsKeywordId,
    setCurrentSelectedOptionsKeywordId,
    InputKeywordDefaultValues,
    defaultValues,
}: {
    filterAddonsFields: Nullable<IPolicyKeyword[]>
    addOnsData: Nullable<IKeyValue[]>
    filterChildAddOnsFields: Nullable<IPolicyKeyword[]>
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>
    setCurrentSelectedOptionsKeywordId: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedOptionsWithId[]>>
    >
    InputKeywordDefaultValues: Nullable<IInputKeywordDefaultValues[]>
    defaultValues: Nullable<IKeyValue[]>
}) => {
    // console.log(filterAddonsFields)
    // console.log(filterChildAddOnsFields)
    // console.log(addOnsData)
    // console.log(currentSelectedOptionsKeywordId)

    const parentFields = filterAddonsFields?.filter(
        (field) =>
            field.FieldCaption ===
            addOnsData?.find((item) => item.key === field.FieldCaption)?.key
    )

    return (
        <AddonsStyle>
            <Card className="customise-plan-card">
                <Stack gap={2}>
                    <Typography
                        variant="h4"
                        className="customise-plan-card-title"
                    >
                        Add-ons
                    </Typography>

                    {parentFields?.map((addOn, index) => {
                        const currentAddon =
                            addOnsData?.find(
                                (item) => item.key === addOn.FieldCaption
                            ) ?? null

                        return (
                            <Box key={addOn.Keyword}>
                                {index !== 0 ? (
                                    <Divider sx={{ my: 1 }} />
                                ) : null}

                                <InputFieldsSection
                                    key={addOn.Keyword}
                                    field={addOn}
                                    currentAddon={currentAddon}
                                    filterChildAddOnsFields={
                                        filterChildAddOnsFields
                                    }
                                    currentSelectedOptionsKeywordId={
                                        currentSelectedOptionsKeywordId
                                    }
                                    setCurrentSelectedOptionsKeywordId={
                                        setCurrentSelectedOptionsKeywordId
                                    }
                                    InputKeywordDefaultValues={
                                        InputKeywordDefaultValues
                                    }
                                    defaultValues={defaultValues}
                                />
                            </Box>
                        )
                    })}
                </Stack>
            </Card>
        </AddonsStyle>
    )
}

const AddonsStyle = styled(Box)(({ theme }) => ({
    '.button-grid': {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        width: '100%',
        gap: theme.spacing(1),
        overflowX: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
            display: 'none',
        },
        '&-ms-overflow-style:': {
            display: 'none',
        },
        '& button': {
            flex: 'none',
            padding: theme.spacing(1.25, 2.5),
            fontSize: theme.spacing(1.75),
            '&:hover': {
                background: theme.palette.background.default,
            },
        },
    },
}))
