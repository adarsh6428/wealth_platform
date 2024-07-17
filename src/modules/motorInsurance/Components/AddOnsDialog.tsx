import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Checkbox,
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
import { Nullable } from 'src/utilities'
import { IMotorPremiumMasterList } from 'src/utilities/types/motorInsurance.types'
import { useVehicleAddOn } from '../hooks'

export const AddOnsDialog = ({
    open,
    setOpen,
    setMotorPremiumMasterList,
}: {
    open: boolean
    setOpen: React.Dispatch<SetStateAction<boolean>>
    setMotorPremiumMasterList: React.Dispatch<
        SetStateAction<Nullable<IMotorPremiumMasterList[]>>
    >
}) => {
    const { addOnsFeature, handleCheckboxChange } = useMotorInsuranceContext()
    const { addOnMasterList } = useVehicleAddOn()
    const theme = useTheme()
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
                <IconButton
                    onClick={() => {
                        setOpen(false)
                        setMotorPremiumMasterList(null)
                    }}
                >
                    <Close />
                </IconButton>
            </Stack>
            <Box
                mx={2}
                sx={{
                    background: theme.palette.common.others,
                    py: 1,
                    px: 2,
                    borderRadius: 12,
                    width: 'fit-content',
                }}
            >
                <Typography variant="h6">Mandatory</Typography>
            </Box>
            <Stack sx={{ p: 2, gap: 2 }}>
                {addOnMasterList?.map((item, index) => (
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
                                htmlFor={`checkbox-${item.addoncode}`}
                                style={{ flex: '1' }}
                            >
                                <Stack sx={{ display: 'flex', gap: 1 }}>
                                    {/* {item.isMandatory && (
                                        <Chip
                                            label="Mandatory"
                                            sx={{
                                                backgroundColor:
                                                    'common.others',
                                                width: 'min-content',
                                            }}
                                        />
                                    )} */}
                                    <Typography
                                        variant="body1"
                                        fontWeight={700}
                                    >
                                        {item.addonname}
                                    </Typography>
                                </Stack>
                            </label>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        id={`checkbox-${item.addoncode}`}
                                        color="secondary"
                                        sx={{ p: 0 }}
                                        checked={addOnsFeature.includes(
                                            item.addoncode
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
                                    handleCheckboxChange(item.addoncode)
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
                                fullWidth
                                onClick={() => {
                                    setOpen(false)
                                    setMotorPremiumMasterList(null)
                                }}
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
