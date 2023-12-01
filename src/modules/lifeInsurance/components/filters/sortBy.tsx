import { Close } from '@mui/icons-material'
import {
    Box,
    Dialog,
    IconButton,
    RadioGroup,
    Typography,
    styled,
} from '@mui/material'
import { RadioButtonsWithDivider } from 'src/components'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'
import { sortOptions } from '../..'

export function SortOptionsDialog() {
    const { openSortDialog, setOpenSortDialog } = useLifePolicyContext()
    return (
        <Dialog
            fullWidth
            PaperProps={{
                style: {
                    // display: 'flex',
                    // flexDirection: 'column',
                    // justifyContent: 'flex-end',
                    // alignItems: 'center',
                    position: 'fixed',
                    bottom: 0,
                    padding: 10,
                    borderRadius: 24,
                },
            }}
            open={openSortDialog}
        >
            <DialogStyled>
                <Box className="header-container">
                    <Typography variant="h4" fontWeight={800}>
                        {' '}
                        Sort By
                    </Typography>
                    <IconButton onClick={() => setOpenSortDialog(false)}>
                        <Close />
                    </IconButton>
                </Box>
                <RadioGroup>
                    <RadioButtonsWithDivider
                        paramsTitle="sortBy"
                        setOpenSortDialog={setOpenSortDialog}
                        options={sortOptions}
                    />
                </RadioGroup>
            </DialogStyled>
        </Dialog>
    )
}

const DialogStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    '.header-container': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
}))
