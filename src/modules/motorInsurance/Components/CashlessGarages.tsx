import { Search } from '@mui/icons-material'
import {
    Box,
    Divider,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { InputWrapper } from 'src/components'
import { garageData } from './cashlessgarageData'

export const CashlessGarages = () => {
    const [searchValue, setSearchValue] = useState<string>('')
    const theme = useTheme()
    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const filteredGarage = garageData?.filter((vehicle) =>
        vehicle.title.toLowerCase().includes(searchValue.toLowerCase())
    )
    return (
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
            {filteredGarage?.map((ele) => (
                <>
                    <Stack gap={0.5}>
                        <Typography variant="h6">{ele.title}</Typography>
                        <Typography variant="body1" sx={{ opacity: 0.5 }}>
                            {ele.discription}
                        </Typography>
                    </Stack>
                    <Divider />
                </>
            ))}
            <Box sx={{ textAlign: 'center' }}>
                <Typography>Last updated 23rd June, 2023</Typography>
            </Box>
        </Stack>
    )
}
