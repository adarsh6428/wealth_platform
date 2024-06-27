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
import { useFormContext } from 'react-hook-form'
import {
    IKeyValue,
    IPolicyKeyword,
    IPolicyKeywordValue,
    Nullable,
} from 'src/utilities'
import { DrawInput } from '.'

const getControlType = (field: IPolicyKeyword) => {
    const controlType = field.KeywordValues.every(
        (option: { ValueField: string }) =>
            option.ValueField === 'Y' || option.ValueField === 'N'
    )
        ? 'YesNo'
        : (field.ControlType as 'Dropdown' | 'Number' | 'DOB' | 'Text')

    return controlType
}

const RenderInputs = ({
    addOnName,
    subChildAddonFields,
    currentSelectedOptionsKeywordId,
    handleUpdateCurrentSelectedOptionsKeywordId,
}: {
    addOnName: string
    subChildAddonFields: Nullable<IPolicyKeyword[]>
    currentSelectedOptionsKeywordId: {
        field: string
        id: number
    }[]
    handleUpdateCurrentSelectedOptionsKeywordId: (
        arr: { field: string; id: number }[]
    ) => void
}) => {
    const form = useFormContext()
    const { watch } = useFormContext()
    const handleFieldOnChange = (fieldName: string) => {
        const field = subChildAddonFields?.find(
            (item) => item.Keyword === fieldName
        )
        const OptionValue = watch(fieldName)
        const OptionId = field?.KeywordValues.find(
            (item) => item.ValueField === OptionValue
        )?.Id

        const updatedArr = currentSelectedOptionsKeywordId.flatMap((option) => {
            if (option.field === fieldName) {
                let filteredArr = currentSelectedOptionsKeywordId.filter(
                    (item) => item.field !== fieldName
                )
                filteredArr = [
                    ...currentSelectedOptionsKeywordId,
                    { field: fieldName, id: OptionId ?? 0 },
                ]
                return filteredArr
            }
            const updatedArr = [
                ...currentSelectedOptionsKeywordId,
                { field: fieldName, id: OptionId ?? 0 },
            ]
            return updatedArr
        })

        handleUpdateCurrentSelectedOptionsKeywordId(updatedArr)
    }

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr?.some((item) =>
            currentSelectedOptionsKeywordId
                .map((item) => item.id)
                ?.includes(parseInt(item, 10))
        )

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
                        // type="Text"
                        type={getControlType(field)}
                        // label={field.Keyword}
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
    // childFields,
    filterChildAddOnsDependencyFieldsOptions,
    currentSelectedOptionsKeywordId,
    handleUpdateCurrentSelectedOptionsKeywordId,
}: {
    field: IPolicyKeyword
    currentAddon: Nullable<IKeyValue>
    // childFields: Nullable<IPolicyKeyword[]>
    filterChildAddOnsDependencyFieldsOptions: Nullable<IPolicyKeyword[]>
    currentSelectedOptionsKeywordId: {
        field: string
        id: number
    }[]
    handleUpdateCurrentSelectedOptionsKeywordId: (
        arr: { field: string; id: number }[]
    ) => void
}) => {
    const form = useFormContext()
    const addOnFieldName = field.Keyword
    const subChildAddonFields =
        filterChildAddOnsDependencyFieldsOptions?.filter(
            (field) => field.Keyword === addOnFieldName
        )

    // const isCheckBoxOnly = getControlType(field) === 'YesNo'
    // const [checked, setChecked] = useState<boolean>(false)

    const handleCheckboxChange = (val: boolean) => {
        if (val) {
            form.setValue(addOnFieldName, 'Y')

            // set the radiobuttons as false on inital rider select
            // fields.forEach((item) => {
            //     const defaultValue = defaultValues?.find(
            //         (field) => field.key === riderFieldName
            //     )?.value
            //     form.setValue(item.Keyword, defaultValue)
            // })
        } else {
            form.setValue(addOnFieldName, 'N')

            // reset the selected rider fields
            const values = form.getValues()
            subChildAddonFields?.forEach((item) =>
                form.resetField(item.Keyword as keyof typeof values)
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
                    // checked={form.watch(addOnFieldName) === 'Y'}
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
                    {currentAddon?.key} - {field.Keyword}
                </Typography>
                <Typography variant="body2" fontWeight={400} mt={0.5}>
                    {currentAddon?.value}
                </Typography>
            </label>
            {(subChildAddonFields?.length ?? 0) > 0 &&
                form.watch(addOnFieldName) === 'Y' && (
                    <RenderInputs
                        addOnName={addOnFieldName}
                        subChildAddonFields={subChildAddonFields ?? null}
                        currentSelectedOptionsKeywordId={
                            currentSelectedOptionsKeywordId ?? null
                        }
                        handleUpdateCurrentSelectedOptionsKeywordId={
                            handleUpdateCurrentSelectedOptionsKeywordId ?? null
                        }
                    />
                )}
        </>
    )
}

export const Addons = ({
    filterAddonsFields,
    addOnsData,
    filterChildAddOnsDependencyFieldsOptions,
    currentSelectedOptionsKeywordId,
    handleUpdateCurrentSelectedOptionsKeywordId,
}: {
    filterAddonsFields: Nullable<IPolicyKeyword[]>
    addOnsData: Nullable<IKeyValue[]>
    filterChildAddOnsDependencyFieldsOptions: Nullable<IPolicyKeyword[]>
    currentSelectedOptionsKeywordId: {
        field: string
        id: number
    }[]
    handleUpdateCurrentSelectedOptionsKeywordId: (
        arr: { field: string; id: number }[]
    ) => void
}) => (
    // Can the addons have seperate field than yes/no?
    // const theme = useTheme()
    // console.log(filterAddonsFields, filterChildAddOnsDependencyFieldsOptions)
    <AddonsStyle>
        <Card className="customise-plan-card">
            <Stack gap={2}>
                <Typography variant="h4" className="customise-plan-card-title">
                    Add-ons
                </Typography>

                {/* {console.log(filterAddonsFields)} */}

                {filterAddonsFields?.map((addOn, index) => {
                    const currentAddon =
                        addOnsData?.find(
                            (item) => item.key === addOn.FieldCaption
                        ) ?? null

                    // const childFields = filterAddonsFields?.filter(
                    //     (field) => field.ParentControl === addOn.Keyword
                    // )

                    return (
                        <Box key={addOn.Keyword}>
                            {index !== 0 ? <Divider sx={{ my: 1 }} /> : null}

                            <InputFieldsSection
                                key={addOn.Keyword}
                                field={addOn}
                                currentAddon={currentAddon}
                                filterChildAddOnsDependencyFieldsOptions={
                                    filterChildAddOnsDependencyFieldsOptions
                                }
                                currentSelectedOptionsKeywordId={
                                    currentSelectedOptionsKeywordId
                                }
                                handleUpdateCurrentSelectedOptionsKeywordId={
                                    handleUpdateCurrentSelectedOptionsKeywordId
                                }
                            />
                        </Box>
                    )
                })}

                {/* <Stack className="button-grid">
                        {addOnsList?.map((item, index) => (
                            <Chip
                                label={item.key}
                                key={item.key}
                                sx={{
                                    backgroundColor:
                                        index % 2 === 0
                                            ? 'info.main'
                                            : 'primary.main',
                                }}
                            />
                        ))}
                    </Stack> */}

                {/* <Divider /> */}

                <Stack gap={2}>
                    {/* {addOnsList?.map((addOns, index) => (
                            <Box key={addOns.key}>
                                <Stack
                                    className="card-checkbox-grid"
                                    alignItems="flex-start"
                                >
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                color="secondary"
                                                id={`addons-${addOns.key.replace(/\s+/g, '')}`}
                                            />
                                        }
                                        label={undefined}
                                    />
                                    <Typography
                                        variant="body2"
                                        className="price-text"
                                    >
                                        TO BE CALCULATED
                                    </Typography>
                                </Stack>
                                <label
                                    htmlFor={`addons-${addOns.key.replace(/\s+/g, '')}`}
                                >
                                    <Typography
                                        variant="body1"
                                        fontWeight={700}
                                    >
                                        {addOns.key}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={400}
                                        mt={0.5}
                                    >
                                        {addOns.value}
                                    </Typography>
                                </label>

                                {index !== addOnsList.length - 1 ? (
                                    <Divider sx={{ mt: 2 }} />
                                ) : null}
                            </Box>
                        ))} */}
                </Stack>
            </Stack>
        </Card>
    </AddonsStyle>
)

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
