import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material'
import {
    IconButton,
    Stack,
    TextField,
    TextFieldProps,
    Typography,
    styled,
} from '@mui/material'
import { FC, useState } from 'react'

export const TextInput: FC<TextFieldProps> = ({ label, name, ...props }) => {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <AddClientForm>
            <Typography
                className="label"
                variant="overline"
                component="label"
                htmlFor={name}
            >
                {label}
            </Typography>
            <TextField
                id={name}
                name={name}
                type={showPassword ? 'password' : 'text'}
                InputProps={{
                    endAdornment: (
                        <IconButton
                            onClick={() =>
                                setShowPassword((prev: boolean) => !prev)
                            }
                        >
                            {showPassword ? (
                                <VisibilityOffOutlined />
                            ) : (
                                <VisibilityOutlined />
                            )}
                        </IconButton>
                    ),
                }}
                {...props}
            />
        </AddClientForm>
    )
}

const AddClientForm = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(1),
}))
