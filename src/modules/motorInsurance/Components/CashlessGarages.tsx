import { Search } from '@mui/icons-material'
import {
    Button,
    Divider,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ButtonContainer, InputWrapper } from 'src/components'

export const CashlessGarages = () => {
    const { customerId } = useParams()
    const [searchValue, setSearchValue] = useState<string>('')
    const theme = useTheme()
    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    return (
        <>
            <Stack gap={2.5} sx={{ mb: 12 }}>
                <InputWrapper label="Search Garages">
                    <OutlinedInput
                        type="text"
                        sx={{
                            backgroundColor: theme.palette.background.paper,
                            borderRadius: 1.5,
                        }}
                        onChange={handleSearchInput}
                        endAdornment={<Search color="secondary" />}
                        placeholder="Garages Name"
                    />
                </InputWrapper>

                <Stack gap={0.5}>
                    <Typography variant="h6">Misa Garage</Typography>
                    <Typography variant="body1" sx={{ opacity: 0.5 }}>
                        Shop No 1,Bismillah Residency,Sir JJ Road,Near JJ Signal
                        Juntion, Near JJ Signal Juntion, Shop No 1,Bismillah
                        Residency, Sir Jamshedji Jeejeebhoy Rd, near JJ,
                        Nagpada, Mumbai, Maharashtra 400008, India. It has a
                        rating of 4.2 stars on Google Maps.
                    </Typography>
                </Stack>
                <Divider />
            </Stack>

            <ButtonContainer
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: 'primary.dark',
                }}
            >
                <Button
                    variant="contained"
                    // href={`/${customerId}/motor-insurance/offers-list`}
                    fullWidth
                    sx={{
                        background: 'none',
                        border: '2px solid #0E86A6',
                        color: '#0E86A6',
                    }}
                >
                    PAY LATER
                </Button>
                <Button
                    variant="contained"
                    // href={`/${customerId}/motor-insurance/offers-list`}
                    fullWidth
                >
                    PAY NOW
                </Button>
            </ButtonContainer>
        </>
    )
}
