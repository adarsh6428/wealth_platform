import {
    Box,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { IKeyValue, IPolicyKeyword, Nullable } from 'src/utilities'

const getControlType = (field: IPolicyKeyword) => {
    const controlType = field.KeywordValues.every(
        (option: { ValueField: string }) =>
            option.ValueField === 'Y' || option.ValueField === 'N'
    )
        ? 'YesNo'
        : (field.ControlType as 'Dropdown' | 'Number' | 'DOB' | 'Text')

    return controlType
}

const InputFeildsSection = ({
    field,
    currentAddon,
    childFields,
}: {
    field: IPolicyKeyword
    currentAddon: Nullable<IKeyValue>
    childFields: Nullable<IPolicyKeyword[]>
}) => {
    const form = useFormContext()
    const addOnFieldName = field.Keyword

    const isCheckBoxOnly = getControlType(field) === 'YesNo'
    const [checked, setChecked] = useState<boolean>(false)

    const handleCheckboxChange = (val: boolean) => {
        setChecked(val)
    }

    return (
        <>
            <Stack className="card-checkbox-grid" alignItems="flex-start">
                <FormControlLabel
                    control={
                        <Checkbox
                            color="secondary"
                            id={`addOn-${currentAddon?.key.replace(/\s+/g, '')}`}
                            // checked={form.watch(addOnFieldName) === 'Y'}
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
            {/* // TODO: Condition for Additional Input */}
            {/* {!isCheckBoxOnly && checked &&  } */}
        </>
    )
}

export const Addons = ({
    filterAddonsFields,
    addOnsData,
}: {
    filterAddonsFields: Nullable<IPolicyKeyword[]>
    addOnsData: Nullable<IKeyValue[]>
}) => {
    const theme = useTheme()
    // console.log(filterAddonsFields)
    return (
        <AddonsStyle>
            <Card className="customise-plan-card">
                <Stack gap={2}>
                    <Typography
                        // TODO: Work on add ons
                        variant="h4"
                        className="customise-plan-card-title"
                    >
                        Add-ons
                    </Typography>

                    {/* {console.log(filterAddonsFields)} */}

                    {filterAddonsFields?.map((addOn, index) => {
                        const currentAddon =
                            addOnsData?.find(
                                (item) => item.key === addOn.FieldCaption
                            ) ?? null

                        // TODO: Child fields
                        const childFields = filterAddonsFields?.filter(
                            (field) => field.ParentControl === addOn.Keyword
                        )

                        // TODO: Add condition for fields that are not for directly showing & only parent
                        // TODO: Check the deductible cover
                        // TODO: Check required thing on fields or use the Field.DefaultValue

                        return (
                            <Box key={addOn.Keyword}>
                                {index !== 0 ? (
                                    <Divider sx={{ my: 1 }} />
                                ) : null}

                                <InputFeildsSection
                                    key={addOn.Keyword}
                                    field={addOn}
                                    currentAddon={currentAddon}
                                    childFields={childFields}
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
