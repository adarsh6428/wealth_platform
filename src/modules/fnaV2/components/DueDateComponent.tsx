import {
    Box,
    Button,
    Dialog,
    Divider,
    FormControlLabel,
    Popover,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { StaticDatePicker } from '@mui/x-date-pickers'
import {
    addDays,
    addMonths,
    format,
    lastDayOfMonth,
    lastDayOfWeek,
} from 'date-fns'
import React, { Fragment, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useFnaGoalContext } from 'src/providers'
import { IDueDateOption, IFnaOutput, IPostFna, Nullable } from 'src/utilities'

export const DueDateComponent = ({ id }: { id: string }) => {
    const {
        setOpenDatePicker,
        anchorEl,
        displayLabel,
        handleClick,
        handleSelect,
        onDatePickerAccept,
        openDatePicker,
        handleClose,
        friendlyDueDateOptions,
        selectedValue,
    } = useDueDate(id)

    return (
        <Box>
            <Button
                startIcon={
                    <Box
                        component="img"
                        src="/assets/icons/event.svg"
                        alt="event"
                    />
                }
                variant="text"
                id="basic-button"
                aria-controls={anchorEl ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={anchorEl ? 'true' : undefined}
                onClick={handleClick}
            >
                <Typography
                    variant="body2"
                    color="common.white"
                    textTransform="none"
                >
                    {displayLabel}
                </Typography>
            </Button>
            <Popover
                id={id}
                open={!!anchorEl}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: 5,
                            bgcolor: 'primary.dark',
                            width: '100%',
                        },
                    },
                }}
            >
                <Stack p={2} maxWidth={500}>
                    <Typography variant="h6" my={0.5} textTransform="uppercase">
                        Set Due Date
                    </Typography>
                    <RadioGroup value={selectedValue?.optionId}>
                        {friendlyDueDateOptions?.map((item, index) => (
                            <Fragment key={String(item.value)}>
                                {index !== 0 && <Divider />}
                                <FormControlLabel
                                    onChange={() => handleSelect(item)}
                                    value={item.optionId}
                                    label={item.label}
                                    control={<Radio color="info" />}
                                />
                            </Fragment>
                        ))}
                    </RadioGroup>
                </Stack>
            </Popover>
            <StaticDatePickerDialog
                open={openDatePicker}
                setOpen={setOpenDatePicker}
                selectedValue={new Date(selectedValue?.value ?? new Date())}
                onAccept={onDatePickerAccept}
            />
        </Box>
    )
}

interface IStaticDatePickerDialog {
    open: boolean
    setOpen: (open: boolean) => void
    selectedValue: Nullable<Date>
    onAccept: (value: Nullable<Date>) => void
}

const StaticDatePickerDialog = ({
    open,
    setOpen,
    selectedValue,
    onAccept,
}: IStaticDatePickerDialog) => {
    const [value, setValue] = useState<Nullable<Date>>(new Date())
    useEffect(() => {
        setValue(selectedValue)
    }, [selectedValue])

    return (
        <Dialog open={open}>
            <StaticDatePicker
                value={value}
                disablePast
                onChange={(newValue) => setValue(newValue)}
                onAccept={(newValue) => {
                    onAccept(newValue)
                    setOpen(false)
                }}
                onClose={() => setOpen(false)}
            />
        </Dialog>
    )
}

const useDueDate = (groupId: string) => {
    const id = groupId as unknown as
        | keyof Pick<IFnaOutput, 'lifeProtection' | 'medical'>
        | 'retirement'
    const [openDatePicker, setOpenDatePicker] = useState(false)
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
    const { postUserFNA, allFna, clientFnaData } = useFnaGoalContext()
    const [selectedValue, setSelectedValue] = useStateReinitialize(
        allFna?.input?.dueDates?.[id] ?? null
    )

    const { customerId } = useParams()
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = () => {
        setAnchorEl(null)
    }
    if (id === 'lifeProtection')
        console.log(allFna?.input?.dueDates?.[id], selectedValue)
    const [isCustom, setIsCustom] = useState(false)
    const handleSelect = (selectedOption: IDueDateOption) => {
        if (selectedOption.optionId === 'customDate') {
            setOpenDatePicker(true)
        } else {
            setIsCustom(false)
            setSelectedValue(selectedOption)
            postFnaWithDueDate(selectedOption)
        }
        handleClose()
    }

    const friendlyDueDateOptions = DueDateOptions.map((option) =>
        isCustom && option.optionId === 'customDate'
            ? { ...option, value: selectedValue?.value ?? new Date() }
            : option
    )

    const getLabelToDisplay = () => {
        if (!selectedValue) return 'Select Due Date'
        if (selectedValue.optionId === 'customDate') {
            return `Due for ${format(
                new Date(selectedValue?.value ?? new Date()),
                'dd MMM yyyy'
            )}`
        }
        return `Due for ${selectedValue.label}`
    }

    const displayLabel = getLabelToDisplay()

    const postFnaWithDueDate = (selectedValue: IDueDateOption) => {
        if (!customerId) return
        const updatedInput = {
            ...allFna?.input,
            dueDates: {
                ...(allFna?.input?.dueDates ?? {}),
                [id]: selectedValue,
            },
        }
        const postBody: IPostFna = {
            customerId,
            fnaId: 'all',
            inputJson: JSON.stringify(updatedInput),
            outputJson: JSON.stringify(allFna?.output),
            fNAScore: allFna?.score ?? 0,
            custFNAScore: clientFnaData?.custFnaScore ?? 0,
            custFNAComplPercent:
                ((clientFnaData?.custFnaScore ?? 0) / 10) * 100,
        }
        postUserFNA?.mutate(postBody)
    }

    const onDatePickerAccept = (value: Date | null) => {
        const customDateOption = DueDateOptions.find(
            ({ optionId }) => optionId === 'customDate'
        )
        if (!customDateOption) return
        setIsCustom(true)
        setSelectedValue({
            label: customDateOption?.label,
            optionId: customDateOption?.optionId,
            value: value ?? new Date(),
        })
        postFnaWithDueDate({
            label: customDateOption?.label,
            optionId: customDateOption?.optionId,
            value: value ?? new Date(),
        })
    }
    return {
        handleClose,
        anchorEl,
        handleSelect,
        onDatePickerAccept,
        displayLabel,
        openDatePicker,
        setOpenDatePicker,
        handleClick,
        friendlyDueDateOptions,
        selectedValue,
    }
}

const useStateReinitialize = (initialState: Nullable<IDueDateOption>) => {
    const [state, setState] = useState(initialState)
    useEffect(() => {
        setState(initialState)
    }, [initialState])
    return [state, setState] as const
}

const DueDateOptions: IDueDateOption[] = [
    {
        label: 'This Week',
        value: lastDayOfWeek(new Date()),
        optionId: 'thisWeek',
    },
    {
        label: 'Next Week',
        value: lastDayOfWeek(addDays(new Date(), 7)),
        optionId: 'nextWeek',
    },
    {
        label: 'Later This Month',
        value: lastDayOfMonth(new Date()),
        optionId: 'laterThisMonth',
    },
    {
        label: 'Next Month',
        value: lastDayOfMonth(addMonths(new Date(), 1)),
        optionId: 'nextMonth',
    },
    {
        label: 'Custom Date',
        value: 'customDate',
        optionId: 'customDate',
    },
]
