import { Close } from '@mui/icons-material'
import {
    Button,
    Checkbox,
    Chip,
    Dialog,
    Divider,
    FormControlLabel,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { SetStateAction } from 'react'
import { ButtonContainer, DarkPaper } from 'src/components'
import { useMotorInsuranceContext } from 'src/providers'
import { addOnsList } from '../motorInsurance.constant'

export const AddOnsDialog = ({
    open,
    setOpen,
}: {
    open: boolean
    setOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const theme = useTheme()
    const { addOnsFeature, handleCheckboxChange } = useMotorInsuranceContext()
    // console.log(addOnsFeature, '=============>')
    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullScreen
            component={DarkPaper}
            PaperProps={{
                sx: {
                    backgroundColor: 'common.black',
                },
            }}
        >
            <Stack
                alignItems="center"
                justifyContent="space-between"
                flexDirection="row"
                p={2}
            >
                <Stack>
                    <Typography variant="h6">Add-ons</Typography>
                    <Typography variant="body2" fontSize="11px">
                        Car Insurance
                    </Typography>
                </Stack>
                <IconButton onClick={() => setOpen(false)}>
                    <Close />
                </IconButton>
            </Stack>

            <Stack sx={{ p: 2, gap: 2 }}>
                {addOnsList.map((item, index) => (
                    <>
                        {index !== 0 && (
                            <Divider sx={{ backgroundColor: 'common.white' }} />
                        )}
                        <Stack
                            flexDirection="row"
                            alignItems="center"
                            justifyContent="space-between"
                            gap={2}
                            key={item.id}
                        >
                            <label
                                htmlFor={`checkbox-${item.label}`}
                                style={{ flex: '1' }}
                            >
                                <Stack sx={{ display: 'flex', gap: 1 }}>
                                    {item.isMandatory && (
                                        <Chip
                                            label="Mandatory"
                                            sx={{
                                                backgroundColor:
                                                    'common.others',
                                                width: 'min-content',
                                            }}
                                        />
                                    )}
                                    <Typography
                                        variant="body1"
                                        fontWeight={700}
                                    >
                                        {item.label}
                                    </Typography>
                                </Stack>
                            </label>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        id={`checkbox-${item.label}`}
                                        color="secondary"
                                        sx={{ p: 0 }}
                                        checked={addOnsFeature.includes(
                                            item.label
                                        )}
                                    />
                                }
                                sx={{
                                    '& .MuiButtonBase-root': {
                                        color: 'common.white',
                                    },
                                    marginRight: 0,
                                }}
                                label=""
                                labelPlacement="start"
                                onChange={() =>
                                    handleCheckboxChange(item.label)
                                }
                            />
                        </Stack>

                        <ButtonContainer
                            sx={{
                                position: 'fixed',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                // backgroundColor: 'primary.dark',
                            }}
                        >
                            <Button
                                variant="contained"
                                // href={`/${customerId}/motor-insurance/vehicle-variant`}
                                // href={`/${customerId}/motor-insurance/vehicle-registration`}
                                fullWidth
                            >
                                APPLY ADD-ONS
                            </Button>
                        </ButtonContainer>
                    </>
                ))}
            </Stack>
        </Dialog>
    )
}
