import BorderColorOutlinedIcon from '@mui/icons-material/BorderColorOutlined'
import CloseIcon from '@mui/icons-material/Close'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import {
    Box,
    Button,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { Fragment, SetStateAction, useState } from 'react'
import { HospitalsInArea } from '../health.constants'

export const CashLessHospitalComponent = () => {
    const theme = useTheme()
    const [searchInput, setSearchInput] = useState<string>('')

    // const { apiHeaderData } = useHealthContext()

    // const pinObject = (apiHeaderData as ApiSetObjectState)?.PolicyDetails.find(
    //     (item: { key: string; value: string }) => item.key === '@PINCODE'
    // )

    const [userPinCode, setUserPinCode] = useState<number | undefined>(
        undefined
    )

    const handleSearchChange = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchInput(event.target.value)
    }

    const handlePinCodeChange = (event: { target: { value: string } }) => {
        const inputValue = event.target.value
        const numericValue = inputValue.replace(/[^\d]/g, '')
        const truncatedValue = numericValue.slice(0, 6)
        const parsedValue =
            truncatedValue === '' ? 0 : parseInt(truncatedValue, 10)

        setUserPinCode(parsedValue)
    }

    const filteredHospitals = HospitalsInArea.filter((hospital) =>
        hospital.name.toLowerCase().includes(searchInput.toLowerCase())
    )

    const [isModalDialogOpen, setIsModalDialogOpen] = useState<boolean>(false)

    const handleModalDialog = () => {
        setIsModalDialogOpen(!isModalDialogOpen)
    }

    return (
        <HealthCashlessHospitalStyle>
            <Stack className="cashless-title-container">
                <Typography variant="h6" gutterBottom>
                    {HospitalsInArea.length} Hospitals in your area
                </Typography>
                <IconButton onClick={handleModalDialog}>
                    <BorderColorOutlinedIcon />
                </IconButton>
            </Stack>

            <Typography mt={2} mb={0.5}>
                Search Hospitals
            </Typography>

            <OutlinedInput
                fullWidth
                type="text"
                placeholder="search"
                className="search-address"
                onChange={handleSearchChange}
                endAdornment={
                    <IconButton>
                        <SearchOutlinedIcon />
                    </IconButton>
                }
            />

            {filteredHospitals.map((hospital) => (
                <Fragment key={hospital.id}>
                    <Typography variant="body2" className="hospital-name">
                        {hospital.name}
                    </Typography>
                    <Typography variant="body2" className="hospital-address">
                        {hospital.address}
                    </Typography>
                    <Divider className="divider" />
                </Fragment>
            ))}

            <Dialog
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                    },
                }}
                open={isModalDialogOpen}
                onClose={handleModalDialog}
            >
                <DialogTitle fontSize={20}>
                    <Stack
                        sx={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Typography variant="h5">Nearby Hospitals</Typography>
                        <IconButton
                            onClick={handleModalDialog}
                            sx={{
                                p: 0,
                                color: theme.palette.grey[500],
                            }}
                        >
                            <CloseIcon />
                        </IconButton>
                    </Stack>
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" mb={0.5}>
                        PIN Code
                    </Typography>
                    <OutlinedInput
                        type="text"
                        placeholder="PIN Code"
                        className="search-address"
                        value={userPinCode}
                        onChange={handlePinCodeChange}
                        endAdornment={
                            <IconButton>
                                <SearchOutlinedIcon />
                            </IconButton>
                        }
                    />

                    <Box mt={2}>
                        <Button
                            fullWidth
                            onClick={handleModalDialog}
                            variant="contained"
                        >
                            Update Location
                        </Button>
                    </Box>
                </DialogContent>
            </Dialog>
        </HealthCashlessHospitalStyle>
    )
}

const HealthCashlessHospitalStyle = styled(Box)(({ theme }) => ({
    '.cashless-title-container': {
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        flexDirection: 'row',
        marginTop: theme.spacing(2),
    },
    '.cashless-dialog-title-container': {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    '.hospital-name': {
        fontWeight: '700',
        lineHeight: '24px',
    },
    '.hospital-address': {
        fontWeight: '400',
        lineHeight: '24px',
        color: '#AAA',
    },
    '.divider': {
        marginTop: '15px',
        marginBottom: '15px',
    },
    '.search-address': {
        marginBottom: '15px',
    },
}))
