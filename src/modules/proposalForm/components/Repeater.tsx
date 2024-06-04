import { yupResolver } from '@hookform/resolvers/yup'
import { Delete, Edit } from '@mui/icons-material'
import {
    Button,
    IconButton,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import { format, parse } from 'date-fns'
import {
    FormProvider,
    useFieldArray,
    useForm,
    useFormContext,
} from 'react-hook-form'
import { useProposalContext } from 'src/providers/proposal'
import { FieldTypeArray } from 'src/providers/proposal/constants'
import { IPForm } from 'src/providers/proposal/types'
import { dateFormatRegex, getProposalFormSchema } from 'src/utilities'
import { GenericProposalField } from '.'

export const Repeater = ({ ControlId, Caption }: IPForm) => {
    const { fieldsByParentId, handleBulkChangeAction, pFormDefaultValues } =
        useProposalContext()
    const repeaterFields = fieldsByParentId?.[ControlId]
    const proposalForm = useFormContext()
    const defaultValues = repeaterFields?.reduce(
        (acc, { ControlId }) => ({
            ...acc,
            [ControlId]: pFormDefaultValues?.[ControlId] ?? '',
        }),
        {}
    )
    const form = useForm({
        defaultValues,
        resolver: yupResolver(
            getProposalFormSchema(repeaterFields, [], FieldTypeArray)
        ),
    })
    console.log(
        'sss',
        getProposalFormSchema(repeaterFields, [], FieldTypeArray).fields
    )
    const { fields, append, remove } = useFieldArray({
        name: ControlId,
    })

    const repeaterArray: Record<'id', string>[] =
        typeof fields === 'string' ? JSON.parse(fields) || [] : fields || []

    const handleAddBtn = form.handleSubmit(async (values) => {
        // const isValid = await form.trigger()
        // if (!isValid) return
        const visibleFieldValues = repeaterFields
            ?.filter(({ VisibleCondition }) => !!VisibleCondition)
            ?.reduce(
                (acc, { ControlId }) => ({
                    ...acc,
                    [ControlId]: values[ControlId],
                }),
                {}
            )

        append(visibleFieldValues)
        form.reset()
        // proposalForm.setValue
        // repeaterFields?.forEach((field) => {
        //     if (field?.ControlId) proposalForm.unregister(field?.ControlId)
        // })

        // --default values set logic--
        // const defaultFields = repeaterFields?.reduce(
        //     (acc, { ControlId }) => ({
        //         ...acc,
        //         [ControlId]: pFormDefaultValues?.[ControlId] ?? '',
        //     }),
        //     {}
        // )
        const fieldIds = Object.entries(defaultValues ?? {}).map(
            ([key, value]) => {
                proposalForm.setValue(key, value)
                return key
            }
        )
        handleBulkChangeAction({ fieldIds })
    })
    const onDelete = (index: number) => {
        remove(index)
    }
    const onEdit = (index: number) => {
        const fields = repeaterArray?.[index]

        const fieldIds = Object.entries(fields ?? {}).map(([key, value]) => {
            let parsedValue = value

            if (dateFormatRegex.test(value)) {
                const parsedDate = parse(value, 'dd-MM-yyyy', new Date())
                const utcDate = new Date(parsedDate).toDateString()
                parsedValue = utcDate
            }

            form.setValue(key, parsedValue)
            proposalForm.setValue(key, parsedValue)
            return key
        })
        handleBulkChangeAction({ fieldIds })
        remove(index)
    }

    if (!repeaterFields) return

    return (
        <Stack gap={2}>
            <FormProvider {...form}>
                <Stack>
                    {repeaterFields.map((field) => (
                        <GenericProposalField
                            key={field.ControlId}
                            {...field}
                            onChange={(e) => {
                                proposalForm.setValue(
                                    field.ControlId,
                                    e?.target?.value
                                )
                                field.onChange()
                            }}
                        />
                    ))}
                </Stack>
                <Button onClick={handleAddBtn} variant="contained">
                    Add
                </Button>
                {!!repeaterArray.length && (
                    <TableContainer component={Paper} title={Caption ?? ''}>
                        <Table aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    {repeaterFields.map(
                                        ({ ControlId, Caption }) => (
                                            <TableCell key={ControlId}>
                                                {Caption}
                                            </TableCell>
                                        )
                                    )}
                                    <TableCell key={ControlId}>
                                        Action
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {repeaterArray?.map(({ id }, index) => (
                                    <TableRow
                                        key={id}
                                        sx={{
                                            '&:last-child td, &:last-child th':
                                                {
                                                    border: 0,
                                                },
                                        }}
                                    >
                                        {repeaterFields.map((field) => (
                                            <TableCell key={field.ControlId}>
                                                {Object.prototype.toString.call(
                                                    proposalForm.getValues(
                                                        `${ControlId}.${index}.${field.ControlId}`
                                                    )
                                                ) === '[object Date]'
                                                    ? format(
                                                          proposalForm.getValues(
                                                              `${ControlId}.${index}.${field.ControlId}`
                                                          ),
                                                          'dd/MM/yyyy'
                                                      )
                                                    : proposalForm
                                                          .getValues(
                                                              `${ControlId}.${index}.${field.ControlId}`
                                                          )
                                                          ?.toString()}
                                            </TableCell>
                                        ))}
                                        <TableCell
                                            key={ControlId}
                                            sx={{ display: 'flex' }}
                                        >
                                            <IconButton
                                                onClick={() => onEdit(index)}
                                            >
                                                <Edit />
                                            </IconButton>
                                            <IconButton
                                                onClick={() => onDelete(index)}
                                            >
                                                <Delete />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </FormProvider>
        </Stack>
    )
}
