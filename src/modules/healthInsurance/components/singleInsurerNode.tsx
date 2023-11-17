import { CopyAllOutlined } from '@mui/icons-material'
import { Box, Checkbox, TextField, useTheme } from '@mui/material'

export interface controlProperties {
    displayLabel: string
    controlName: string
    handleAgeEnabled: (
        event: React.ChangeEvent<HTMLInputElement>,
        checked: boolean
    ) => void
    checkboxName: string
    ageInputName: string
    ageValue: string
    ageEnable: boolean
    handleAgeInput: (event: React.ChangeEvent<HTMLInputElement>) => void
    handleDuplicate: (controlName: string) => void
}

export function SingleInsurerNode(controlProps: controlProperties) {
    const theme = useTheme()
    const {
        controlName,
        displayLabel,
        ageInputName,
        checkboxName,
        ageEnable,
        ageValue,
        handleAgeEnabled,
        handleAgeInput,
        handleDuplicate,
    } = controlProps

    return (
        <Box
            display="flex"
            alignItems="center"
            gap={1}
            key={controlName}
            id={controlName}
            sx={{
                backgroundColor: theme.palette.primary.main,
                padding: 1,
                borderRadius: 2,
                marginY: 1,
            }}
        >
            <Box width="10%">
                <Checkbox
                    onChange={handleAgeEnabled}
                    name={checkboxName}
                    id={checkboxName}
                    checked={ageEnable}
                />
            </Box>
            <Box width="30%">{displayLabel}</Box>
            <Box width="40%">
                <TextField
                    variant="filled"
                    placeholder="Age"
                    size="small"
                    sx={{ backgroundColor: 'black' }}
                    name={ageInputName}
                    id={ageInputName}
                    onChange={handleAgeInput}
                    disabled={!ageEnable}
                    value={ageEnable && ageValue ? ageValue : ''}
                />
            </Box>
            <Box width="10%">
                <CopyAllOutlined onClick={() => handleDuplicate(controlName)} />
            </Box>
        </Box>
    )
}
