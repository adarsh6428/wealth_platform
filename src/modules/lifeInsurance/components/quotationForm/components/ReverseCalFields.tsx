import { Grid, Stack, Switch, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { DropDown } from 'src/components'
import { IGenericInsuranceField } from 'src/providers/lifeInsuranceQuotation'
import { GenericPlanFields } from './GenericPlanFields'

interface IReverseCalFieldsProps {
    reverseCalFields: IGenericInsuranceField[]
}

export const ReverseCalFields = ({
    reverseCalFields,
}: IReverseCalFieldsProps) => {
    console.log({ reverseCalFields })

    const { register, unregister } = useFormContext()
    const [selectedOption] = useWatch({
        name: ['Premium-dropdown'],
    })
    const [checked, setChecked] = useState(false)

    const onChangeSwitch = (
        event: React.ChangeEvent<HTMLInputElement>,
        value: boolean
    ) => {
        setChecked(value)
        reverseCalFields.forEach(({ id }) =>
            id === selectedField.id ? register(id) : unregister(id)
        )
    }

    const dropDownOptions = reverseCalFields.map(({ id, label }) => ({
        label,
        value: id,
    }))
    const selectedField = useMemo(
        () =>
            reverseCalFields.length < 3
                ? reverseCalFields[checked ? 1 : 0]
                : reverseCalFields.find(({ id }) => selectedOption === id) ??
                  reverseCalFields[0],
        [checked, reverseCalFields, selectedOption]
    )

    return (
        <Stack mt={0.5}>
            {reverseCalFields.length < 3 ? (
                // for toggle view to two options
                <Grid container alignItems="center">
                    <Grid item xs={5}>
                        <Typography variant="body2" fontWeight={700}>
                            {reverseCalFields[0].label}
                        </Typography>
                    </Grid>
                    <Grid item xs={2}>
                        <Switch checked={checked} onChange={onChangeSwitch} />
                    </Grid>
                    <Grid item xs={5}>
                        <Typography variant="body2" fontWeight={700}>
                            {reverseCalFields[1].label}
                        </Typography>
                    </Grid>
                </Grid>
            ) : (
                // for dropdown for more than 2 options
                <DropDown name="Premium-dropdown" options={dropDownOptions} />
            )}
            <GenericPlanFields
                key={selectedField.id}
                fieldType={selectedField.fieldType}
                id={selectedField.id}
                label={selectedField.label}
            />
        </Stack>
    )
}
