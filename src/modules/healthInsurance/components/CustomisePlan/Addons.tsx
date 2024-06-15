import {
    Box,
    Card,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { IPolicyKeyword, Nullable } from 'src/utilities'

export const Addons = ({
    filterAddOnsFields,
}: {
    filterAddOnsFields: Nullable<IPolicyKeyword[]>
}) => {
    const theme = useTheme()
    console.log(filterAddOnsFields)
    return (
        <AddonsStyle>
            <Card className="customise-plan-card">
                <Stack gap={2}>
                    <Typography
                        // TODO: Work on add ons
                        variant="h4"
                        className="customise-plan-card-title"
                    >
                        Add-ons
                    </Typography>

                    {/* <Stack className="button-grid">
                        {addOnsList?.map((item, index) => (
                            <Chip
                                label={item.key}
                                key={item.key}
                                sx={{
                                    backgroundColor:
                                        index % 2 === 0
                                            ? 'info.main'
                                            : 'primary.main',
                                }}
                            />
                        ))}
                    </Stack> */}

                    <Divider />

                    <Stack gap={2}>
                        {/* {addOnsList?.map((addOns, index) => (
                            <Box key={addOns.key}>
                                <Stack
                                    className="card-checkbox-grid"
                                    alignItems="flex-start"
                                >
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                color="secondary"
                                                id={`addons-${addOns.key.replace(/\s+/g, '')}`}
                                            />
                                        }
                                        label={undefined}
                                    />
                                    <Typography
                                        variant="body2"
                                        className="price-text"
                                    >
                                        TO BE CALCULATED
                                    </Typography>
                                </Stack>
                                <label
                                    htmlFor={`addons-${addOns.key.replace(/\s+/g, '')}`}
                                >
                                    <Typography
                                        variant="body1"
                                        fontWeight={700}
                                    >
                                        {addOns.key}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={400}
                                        mt={0.5}
                                    >
                                        {addOns.value}
                                    </Typography>
                                </label>

                                {index !== addOnsList.length - 1 ? (
                                    <Divider sx={{ mt: 2 }} />
                                ) : null}
                            </Box>
                        ))} */}
                    </Stack>
                </Stack>
            </Card>
        </AddonsStyle>
    )
}
const AddonsStyle = styled(Box)(({ theme }) => ({
    '.button-grid': {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        width: '100%',
        gap: theme.spacing(1),
        overflowX: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
            display: 'none',
        },
        '&-ms-overflow-style:': {
            display: 'none',
        },
        '& button': {
            flex: 'none',
            padding: theme.spacing(1.25, 2.5),
            fontSize: theme.spacing(1.75),
            '&:hover': {
                background: theme.palette.background.default,
            },
        },
    },
}))
