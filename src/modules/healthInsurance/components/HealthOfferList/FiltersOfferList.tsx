import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Dialog,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { FormProvider, UseFormReturn } from 'react-hook-form'
import { useParams } from 'react-router-dom'
import {
    AutoCompleteInput,
    DarkPaper,
    DropDown,
    TextInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    SumAssuredOptions,
    WaitingPeriodOptions,
    insuranceTypeValue,
} from '../../health.constants'

interface IOfferListFilters {
    isDialogOpen: boolean
    onCloseDialog: () => void
    insurerList: string[]
    healthFilterForm: UseFormReturn<{
        sumAssuredInput?: number | undefined
        sumAssured: string
        waitingPeriod: string
        insurer?: (string | undefined)[] | undefined
    }>
    handleResetValues: () => void
    handleSaveFilters: () => void
}

export const OfferListFilters = ({
    isDialogOpen,
    onCloseDialog,
    insurerList,
    healthFilterForm,
    handleResetValues,
    handleSaveFilters,
}: IOfferListFilters) => {
    const theme = useTheme()
    const { isMobile, isDesktop } = useViewPort()
    const { insuranceType } = useParams()

    return (
        <Dialog
            fullWidth
            PaperComponent={DarkPaper}
            maxWidth="md"
            fullScreen={isMobile}
            open={isDialogOpen}
            onClose={onCloseDialog}
            sx={{
                '& .MuiDialog-paper': { margin: '0', height: '100%' },
                paddingBottom: isDesktop ? '0' : '72px',
            }}
        >
            <HealthFilterStyle>
                <DialogTitle component={Stack} className="dialog-title">
                    <Typography variant="h6" flex={1} className="text-content">
                        {`Filter - ${insuranceTypeValue[insuranceType as 'ACC' | 'INDM' | 'CI']} Health Coverage`}
                    </Typography>

                    <IconButton onClick={() => onCloseDialog()}>
                        <Close />
                    </IconButton>
                </DialogTitle>
                <Container>
                    <FormProvider {...healthFilterForm}>
                        <Stack gap={2}>
                            <DropDown
                                name="sumAssured"
                                label="Sum Assured"
                                variant="light"
                                options={SumAssuredOptions}
                            />

                            {healthFilterForm.watch('sumAssured') ===
                            'Custom' ? (
                                <Box sx={{ ml: 4 }}>
                                    <TextInput
                                        variant="light"
                                        label="Sum Assured (Custom)"
                                        name="sumAssuredInput"
                                        placeholder="Sum Assuredsdad"
                                    />
                                </Box>
                            ) : null}

                            <DropDown
                                name="waitingPeriod"
                                label="Waiting Period"
                                variant="light"
                                options={WaitingPeriodOptions.map((item) => ({
                                    label: item,
                                    value: item,
                                }))}
                            />
                            <AutoCompleteInput
                                multiple
                                limitTags={3}
                                placeholder="Select Insurer"
                                variant="light"
                                label="Insurer"
                                name="insurer"
                                options={[...insurerList].map((item) => ({
                                    value: item,
                                    label: item,
                                }))}
                                disableCloseOnSelect
                            />
                        </Stack>
                    </FormProvider>
                </Container>

                {/* Filter Buttons */}
                <Stack className="footer-buttons">
                    <Button
                        sx={{
                            flex: 1,
                            fontSize: 14,
                            color: theme.palette.common.white,
                        }}
                        variant="text"
                        onClick={() => handleResetValues()}
                    >
                        Reset Filters
                    </Button>
                    <Button
                        sx={{ flex: 1, backgroundColor: 'info.dark' }}
                        variant="contained"
                        onClick={handleSaveFilters}
                    >
                        See Results
                    </Button>
                </Stack>
            </HealthFilterStyle>
        </Dialog>
    )
}

const HealthFilterStyle = styled(Box)(({ theme }) => ({
    '.dialog-title': {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(2),
        justifyContent: 'flex-end',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        padding: theme.spacing(1),
        backgroundColor: theme.palette.common.black,
        border: 0,
    },
    '.filter-title': {
        fontSize: theme.spacing(1.75),
        fontWeight: '700',
        lineHeight: theme.spacing(2),
    },
    '.collapse-card': {
        borderRadius: theme.spacing(1),
        display: 'flex',
        flexDirection: 'column',
    },
    '.collapse-flex': {
        padding: theme.spacing(1, 2),
        display: 'flex',
        flexDirection: 'row',
        gap: 0,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    '.filter-input-label': {
        fontWeight: 'normal',
        flex: 1,
        fontSize: theme.spacing(2),
    },
    '.footer-buttons': {
        background: theme.palette.common.black,
        gap: theme.spacing(1.5),
        bottom: 0,
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        alignItems: 'center',
        flexDirection: 'row',
        position: 'fixed',
        justifyContent: 'center',
        marginTop: 0,
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            justifyContent: 'flex-end',
            marginTop: theme.spacing(2),
        },
    },
}))
