import { yupResolver } from '@hookform/resolvers/yup'
import { Delete, Edit, Tune, WarningAmberOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormLabel,
    IconButton,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import clsx from 'clsx'
import { format, parse } from 'date-fns'
import { useState } from 'react'
import {
    FieldValues,
    FormProvider,
    useFieldArray,
    useForm,
    useFormContext,
    UseFormReturn,
} from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { TextInput } from 'src/components'
import { useProposalContext } from 'src/providers/proposal'
import { FieldTypeArray } from 'src/providers/proposal/constants'
import { IPForm } from 'src/providers/proposal/types'
import {
    dateFormatRegex,
    getDifferenceInYearsFromNow,
    getProposalFormSchema,
    yup,
} from 'src/utilities'
import { GenericProposalField } from '.'
import { useReviewProposalForm } from '../hooks'

export const Repeater = ({ ControlId, Caption }: IPForm) => {
    const theme = useTheme()
    const { redirectToGroup } = useReviewProposalForm()
    const [searchParams] = useSearchParams()
    const isShowingReviewProposal = searchParams.get('review') === 'true'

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
        <StyledStack gap={2}>
            <FormProvider {...form}>
                <div
                    className={clsx({
                        hide: isShowingReviewProposal,
                    })}
                >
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
                </div>
                {!!repeaterArray.length &&
                    repeaterArray.map(({ id }, repeaterArrayIndex) => {
                        const isNomineeRepeater =
                            ControlId === 'RepeaterNominee'
                        if (isNomineeRepeater) {
                            const fieldMap = repeaterFields.reduce(
                                (acc, field) => ({
                                    ...acc,
                                    [field.ControlId]:
                                        proposalForm.getValues(`${ControlId}`)[
                                            repeaterArrayIndex
                                        ][field.ControlId] ?? '',
                                }),
                                {} as Record<string, string>
                            )
                            return (
                                <StyledStack
                                    key={id}
                                    direction="column"
                                    gap={2}
                                    borderTop={
                                        repeaterArrayIndex !== 0
                                            ? '1px solid #CBD5E1'
                                            : ''
                                    }
                                    paddingTop={2}
                                >
                                    <Stack gap={2}>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Stack>
                                                <Typography variant="h6">
                                                    {fieldMap.Txt_NomineeName}
                                                </Typography>
                                                <Typography variant="caption">
                                                    {
                                                        fieldMap.Drd_NomineeRelation
                                                    }
                                                </Typography>
                                            </Stack>
                                            <Stack
                                                direction="row"
                                                className={clsx({
                                                    hide: isShowingReviewProposal,
                                                })}
                                            >
                                                <IconButton
                                                    onClick={() =>
                                                        onEdit(
                                                            repeaterArrayIndex
                                                        )
                                                    }
                                                >
                                                    <Edit />
                                                </IconButton>
                                                <IconButton
                                                    onClick={() =>
                                                        onDelete(
                                                            repeaterArrayIndex
                                                        )
                                                    }
                                                >
                                                    <Delete />
                                                </IconButton>
                                            </Stack>
                                        </Stack>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                        >
                                            <Button
                                                color="primary"
                                                sx={{
                                                    backgroundColor:
                                                        theme.palette.primary
                                                            .dark,
                                                    padding: 1,
                                                    paddingX: 2,
                                                    fontSize: 13,
                                                    textAlign: 'center',
                                                }}
                                            >
                                                {`${Number(fieldMap.Txt_SharePercentage)}% SHARE`}
                                            </Button>

                                            {!isShowingReviewProposal && (
                                                <NomineeShareDialog
                                                    proposalForm={proposalForm}
                                                />
                                            )}
                                        </Stack>
                                        <Typography>
                                            {`${fieldMap.Drd_NomineeGender}, ${getDifferenceInYearsFromNow(fieldMap.Txt_NomineeDOB)}${fieldMap.Drd_NomineeGender[0]} (${format(new Date(fieldMap.Txt_NomineeDOB), 'dd/MM/yy')})`}
                                        </Typography>
                                    </Stack>
                                </StyledStack>
                            )
                        }

                        return (
                            <Stack
                                key={id}
                                direction="column"
                                gap={2}
                                borderTop={
                                    repeaterArrayIndex !== 0
                                        ? '1px solid #CBD5E1'
                                        : ''
                                }
                                paddingTop={2}
                            >
                                <Stack gap={2}>
                                    {repeaterFields.map((field, fieldIndex) => {
                                        const fieldData =
                                            proposalForm.getValues(
                                                `${ControlId}`
                                            )[repeaterArrayIndex][
                                                field.ControlId
                                            ] ?? ''
                                        return (
                                            <Stack
                                                direction="row"
                                                key={field.ControlId}
                                                justifyContent="space-between"
                                            >
                                                <Stack key={ControlId}>
                                                    <Typography variant="h6">
                                                        {field.Caption}
                                                    </Typography>
                                                    <Typography
                                                        key={field.ControlId}
                                                    >
                                                        {Object.prototype.toString.call(
                                                            fieldData
                                                        ) === '[object Date]'
                                                            ? format(
                                                                  fieldData,
                                                                  'dd/MM/yyyy'
                                                              )
                                                            : fieldData?.toString()}
                                                    </Typography>
                                                </Stack>
                                                {fieldIndex === 0 && (
                                                    <Stack
                                                        direction="row"
                                                        className={clsx({
                                                            hide: isShowingReviewProposal,
                                                        })}
                                                    >
                                                        <IconButton
                                                            onClick={() =>
                                                                onEdit(
                                                                    fieldIndex
                                                                )
                                                            }
                                                        >
                                                            <Edit />
                                                        </IconButton>
                                                        <IconButton
                                                            onClick={() =>
                                                                onDelete(
                                                                    fieldIndex
                                                                )
                                                            }
                                                        >
                                                            <Delete />
                                                        </IconButton>
                                                    </Stack>
                                                )}
                                            </Stack>
                                        )
                                    })}
                                </Stack>
                            </Stack>
                        )
                    })}
            </FormProvider>
            {isShowingReviewProposal && (
                <Button
                    sx={{
                        alignSelf: 'flex-end',
                    }}
                    startIcon={<Edit />}
                    onClick={() => redirectToGroup(ControlId)}
                >
                    Edit
                </Button>
            )}
        </StyledStack>
    )
}

const StyledStack = styled(Stack)({
    '.hide': {
        display: 'none',
    },
})

const NomineeShareDialog = ({
    proposalForm,
}: {
    proposalForm: UseFormReturn<FieldValues, undefined, undefined>
}) => {
    const nominees: INominee[] = proposalForm.getValues('RepeaterNominee') ?? []
    const [openNomineeShare, setOpenNomineeShare] = useState<boolean>(false)
    const validations = nominees.reduce(
        (acc, nominee) => ({
            ...acc,
            [nominee.Txt_NomineeName]: yup.number().required().min(0).max(100),
        }),
        {} as Record<string, yup.NumberSchema>
    )

    const schema = yup.object().shape(validations)

    const defaultValues = nominees.reduce(
        (acc, nominee) => ({
            ...acc,
            [nominee.Txt_NomineeName]: nominee.Txt_SharePercentage,
        }),
        {} as Record<string, number>
    )

    const nomineeShareForm = useForm({
        defaultValues,
        resolver: yupResolver(schema),
        mode: 'onChange',
    })

    const handleToggleNomineeShare = () => {
        setOpenNomineeShare((prev) => !prev)
        nomineeShareForm.reset()
    }

    const onSave = () => {
        proposalForm.setValue(
            'RepeaterNominee',
            nominees.map((nominee) => ({
                ...nominee,
                Txt_SharePercentage: nomineeShareForm.getValues(
                    nominee.Txt_NomineeName
                ),
            }))
        )
    }

    const onShareChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
        nomineeShareForm.clearErrors()
        nomineeShareForm.setValue(e.target.name, Number(e?.target?.value))
        const totalSharePercentage = Object.values(
            nomineeShareForm.getValues()
        ).reduce((acc: number, share) => acc + Number(share), 0)
        if (totalSharePercentage > 100) {
            nomineeShareForm.setError(
                e.target.name,
                { type: 'max', message: 'Total share cannot exceed 100%' },
                { shouldFocus: true }
            )
        }
    }

    if (!openNomineeShare)
        return (
            <IconButton onClick={handleToggleNomineeShare}>
                <Tune />
            </IconButton>
        )

    const totalSharePercentage = (() => {
        const sum = Object.values(nomineeShareForm.getValues()).reduce(
            (acc: number, share) => acc + Number(share),
            0
        )
        return sum
    })()

    return (
        <FormProvider {...nomineeShareForm}>
            <Dialog
                open={openNomineeShare}
                fullWidth
                maxWidth="xs"
                onClose={handleToggleNomineeShare}
            >
                <DialogTitle>Edit Nominee Share</DialogTitle>
                <DialogContent>
                    <Box>
                        {nominees.map((nominee) => (
                            <FormControl
                                key={nominee.Txt_NomineeName}
                                sx={{ marginY: 1, width: '100%' }}
                            >
                                <FormLabel sx={{ color: 'white', paddingY: 1 }}>
                                    {nominee.Txt_NomineeName}
                                </FormLabel>
                                <TextInput
                                    name={nominee.Txt_NomineeName}
                                    type="number"
                                    variant="dark"
                                    placeholder="Enter Share"
                                    fullWidth
                                    maxLength={3}
                                    onChange={onShareChange}
                                />
                            </FormControl>
                        ))}
                    </Box>
                    <Box
                        display="flex"
                        alignContent="center"
                        alignItems="center"
                    >
                        <Box flexGrow={1}>Total</Box>
                        <Box flexShrink={1} sx={{ textAlign: 'right' }}>
                            <Box
                                fontWeight="fontWeightBold"
                                fontSize={20}
                                alignItems="center"
                                alignContent="center"
                            >
                                {`${totalSharePercentage}%`}
                                <WarningAmberOutlined
                                    sx={{ color: 'red', paddingTop: 1 }}
                                />
                            </Box>
                            <Box fontSize={13}>Ensure total to be 100%</Box>
                        </Box>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={handleToggleNomineeShare}
                        fullWidth
                        variant="text"
                    >
                        Cancel
                    </Button>
                    <Button onClick={onSave} fullWidth>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </FormProvider>
    )
}

interface INominee {
    Txt_NomineeName: string
    Txt_SharePercentage: number
}
