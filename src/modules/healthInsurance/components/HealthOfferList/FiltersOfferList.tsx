import { yupResolver } from '@hookform/resolvers/yup'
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
import { SetStateAction } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useParams } from 'react-router-dom'
import {
    AutoCompleteInput,
    DarkPaper,
    DropDown,
    TextInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useHealthContext } from 'src/providers'
import { IFilterHealthValues, yup } from 'src/utilities'
import { SumAssuredOptions, WaitingPeriodOptions } from '../../health.constants'
import { useHealthApiValues } from '../../hooks'

interface PolicyDetail {
    key: string
    value: string
}

export const OfferListFilters = ({
    isDialogOpen,
    onCloseDialog,
    healthFilterValues,
    setHealthFilterValues,
    insurerList,
}: {
    isDialogOpen: boolean
    onCloseDialog: () => void
    healthFilterValues: IFilterHealthValues
    setHealthFilterValues: React.Dispatch<SetStateAction<IFilterHealthValues>>
    insurerList: string[]
}) => {
    const theme = useTheme()
    const { isMobile, isDesktop } = useViewPort()
    const { insuranceType } = useParams()
    const updateHealthObject = useHealthApiValues()
    const { apiHealthData } = useHealthContext() // TODO: have to move this obj to offer list hook & update HealthObject

    const healthFilterForm = useForm({
        defaultValues: healthFilterValues,
        resolver: yupResolver(
            yup.object({
                sumAssured: yup.string().required(),
                sumAssuredInput: yup.string(),
                waitingPeriod: yup.string().required(),
                insurer: yup.array().of(yup.string()).required().min(1),
            })
        ),
    })

    const handleResetValues = () => {
        healthFilterForm.reset()
    }

    const handleSaveFilters = () => {
        healthFilterForm.handleSubmit((values) => {
            const updatePolicyDetails = (newPolicyDetails: PolicyDetail[]) => {
                updateHealthObject('PolicyDetails', newPolicyDetails)
                // TODO: Refetch the API if necessary
            }

            // Sum Assured
            let sumAssured = '0'
            const PR_SA_KEY = '@PR_SA'
            const isPRSAPresent = !!apiHealthData.PolicyDetails.some(
                (item) => item.key === PR_SA_KEY
            )

            if (values.sumAssured === 'Any') {
                if (isPRSAPresent) {
                    const updatedPolicyDetails =
                        apiHealthData.PolicyDetails.filter(
                            (item) => item.key !== PR_SA_KEY
                        )
                    updatePolicyDetails(updatedPolicyDetails)
                }
            } else {
                sumAssured =
                    values.sumAssured === 'Custom'
                        ? values.sumAssuredInput ?? ''
                        : values.sumAssured ?? ''

                const updateOrAddPolicyDetail = (
                    details: PolicyDetail[],
                    key: string,
                    value: string
                ): PolicyDetail[] => {
                    const detailIndex = details.findIndex(
                        (item) => item.key === key
                    )
                    if (detailIndex !== -1) {
                        return details.map((item, index) =>
                            index === detailIndex ? { ...item, value } : item
                        )
                    }
                    return [...details, { key, value }]
                }

                const updatedPolicyDetails = updateOrAddPolicyDetail(
                    apiHealthData.PolicyDetails,
                    PR_SA_KEY,
                    sumAssured
                )

                updatePolicyDetails(updatedPolicyDetails)
                // sumAssured =
                //     values.sumAssured === 'Custom'
                //         ? values.sumAssuredInput ?? ''
                //         : values.sumAssured ?? ''

                // const updateOrAddPolicyDetail = (
                //     details: { key: string; value: string }[],
                //     key: string,
                //     value: string
                // ) => {
                //     const detailIndex = details.findIndex(
                //         (item) => item.key === key
                //     )
                //     if (detailIndex !== -1) {
                //         details[detailIndex].value = value
                //     } else {
                //         details.push({ key, value })
                //     }
                //     return details
                // }

                // const updatedPolicyDetails = updateOrAddPolicyDetail(
                //     [...apiHealthData.PolicyDetails],
                //     PR_SA_KEY,
                //     sumAssured
                // )

                // updatePolicyDetails(updatedPolicyDetails)
            }

            // Waiting Period
            // TODO: Add Waiting Period Filter

            // Insurer
            // TODO: add insurer filter

            setHealthFilterValues(values as IFilterHealthValues)
        })()
    }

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
                        {`Filter - ${insuranceType} Health Coverage`}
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
                                <TextInput
                                    variant="light" // TODO: variant not working
                                    name="sumAssuredInput"
                                    placeholder="Sum Assuredsdad"
                                    sx={{ ml: 4 }}
                                />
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
                                variant="light"
                                label="Insurer"
                                name="insurer"
                                options={['Any', ...insurerList].map(
                                    (item) => ({
                                        value: item,
                                        label: item,
                                    })
                                )}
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
