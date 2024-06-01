import { BorderColorOutlined, Close, SearchOutlined } from '@mui/icons-material'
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
import { Fragment } from 'react'
import { HospitalsInArea } from '../../health.constants'
import { useCashlessHospital } from '../../hooks'

export const CashlessHospital = () => {
    const theme = useTheme()
    const {
        handlePinCodeDialog,
        handleSearchChange,
        filteredHospitals,
        isModalDialogOpen,
        userPinCode,
        handlePinCodeChange,
    } = useCashlessHospital()

    return (
        <HealthCashlessHospitalStyle>
            <Stack className="cashless-title-container">
                <Typography variant="h5">
                    {HospitalsInArea.length} Hospitals in your area
                </Typography>
                <IconButton
                    sx={{ p: 0 }}
                    onClick={handlePinCodeDialog}
                    disableRipple
                >
                    <BorderColorOutlined />
                </IconButton>
            </Stack>

            <Stack mt={2} mb={1} gap={0.5}>
                <Typography variant="body1">Search Hospitals</Typography>

                <OutlinedInput
                    fullWidth
                    type="text"
                    placeholder="search"
                    className="search-address"
                    onChange={handleSearchChange}
                    endAdornment={
                        <IconButton>
                            <SearchOutlined />
                        </IconButton>
                    }
                />
            </Stack>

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
                onClose={handlePinCodeDialog}
            >
                <DialogTitle>
                    <Stack
                        sx={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Typography variant="h5">Nearby Hospitals</Typography>
                        <IconButton
                            onClick={handlePinCodeDialog}
                            sx={{
                                padding: 0,
                                color: theme.palette.grey[500],
                            }}
                        >
                            <Close />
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
                                <SearchOutlined />
                            </IconButton>
                        }
                    />

                    <Box mt={2}>
                        <Button
                            fullWidth
                            onClick={handlePinCodeDialog}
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
    },
    '.cashless-dialog-title-container': {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    '.hospital-name': {
        fontWeight: '700',
        lineHeight: theme.spacing(3),
    },
    '.hospital-address': {
        fontWeight: '400',
        lineHeight: theme.spacing(3),
        color: '#AAA',
    },
    '.divider': {
        margin: theme.spacing(2, 0),
    },
    '.search-address': {
        marginBottom: theme.spacing(2),
        backgroundColor: theme.palette.background.paper,
    },
}))
