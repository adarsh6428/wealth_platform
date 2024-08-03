import { ArrowDropDown, ArrowDropUp } from '@mui/icons-material'
import { Box, Button, MenuItem, Popper, Typography } from '@mui/material'
import { FC, useRef, useState } from 'react'
import { countryOptions, useCountryContext } from 'src/providers'

export const CountrySelect: FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const anchor = useRef(null)
    const { country, setCountry } = useCountryContext()
    return (
        <>
            <Button
                sx={{
                    width: '150px',
                    marginX: 'auto',
                    bgcolor: 'primary.dark',
                }}
                className="country-select"
                color="info"
                variant="contained"
                onClick={() => setIsMenuOpen((p) => !p)}
                ref={anchor}
                startIcon={
                    <Box
                        sx={{
                            width: 20,
                            background: 'white',
                        }}
                        component="img"
                        src={`/assets/flags/${country}.svg`}
                        alt={`${country}-flag`}
                    />
                }
                endIcon={isMenuOpen ? <ArrowDropUp /> : <ArrowDropDown />}
            >
                {country.toUpperCase()}
            </Button>
            <Popper
                open={isMenuOpen}
                anchorEl={anchor.current}
                sx={(theme) => ({
                    backgroundColor: theme.palette.background.paper,
                    borderRadius: 8,
                })}
            >
                {countryOptions?.map(({ label, value }) => (
                    <MenuItem
                        onClick={() => {
                            setCountry(value)
                            setIsMenuOpen(false)
                        }}
                        sx={{ gap: 2, justifyContent: 'center' }}
                        key={value}
                        value={value}
                    >
                        <Box
                            sx={{ width: 20, background: 'white' }}
                            component="img"
                            src={`/assets/flags/${value}.svg`}
                        />
                        <Typography>{label}</Typography>
                    </MenuItem>
                ))}
            </Popper>
        </>
    )
}
