import { Close } from '@mui/icons-material'
import {
    Box,
    Divider,
    Drawer,
    FormControlLabel,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'

interface ISortHealthOfferList {
    isDrawerOpen: boolean
    handleSortDialog: () => void
    sortCriteria: string
    handleSortCriteria: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export const SortHealthOfferList = ({
    isDrawerOpen,
    handleSortDialog,
    sortCriteria,
    handleSortCriteria,
}: ISortHealthOfferList) => {
    const theme = useTheme()

    return (
        <Drawer
            open={isDrawerOpen}
            onClose={handleSortDialog}
            anchor="bottom"
            className="sort-drawer"
            sx={{
                '& .MuiDrawer-paper': {
                    borderRadius: '20px',
                    padding: theme.spacing(1.5),
                    margin: theme.spacing(2),
                },
            }}
        >
            <HealthSortDialogStyles>
                <Stack className="sort-title-container">
                    <Typography variant="h4">Sort By</Typography>
                    <IconButton onClick={handleSortDialog}>
                        <Close />
                    </IconButton>
                </Stack>

                <RadioGroup
                    name="sort-group"
                    value={sortCriteria}
                    onChange={handleSortCriteria}
                >
                    <FormControlLabel
                        value="Sum Assured - High to Low"
                        control={<Radio color="secondary" />}
                        label="Sum Assured - High to Low"
                        className="radio-label-container"
                    />

                    <Divider sx={{ backgroundColor: 'divider' }} />

                    <FormControlLabel
                        value="Premium - Low to High"
                        control={<Radio color="secondary" />}
                        label="Premium - Low to High"
                        className="radio-label-container"
                    />
                </RadioGroup>
            </HealthSortDialogStyles>
        </Drawer>
    )
}

const HealthSortDialogStyles = styled(Box)(({ theme }) => ({
    '.sort-title-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    '.radio-label-container': {
        '& .MuiButtonBase-root': {
            color: 'common.white',
        },
        marginRight: 0,
        padding: theme.spacing(1, 0),
    },
}))
