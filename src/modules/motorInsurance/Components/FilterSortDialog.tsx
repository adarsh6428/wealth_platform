import { yupResolver } from '@hookform/resolvers/yup'
import { Close, Search } from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Dialog,
    DialogTitle,
    Divider,
    Drawer,
    FormControlLabel,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { SetStateAction } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useParams } from 'react-router-dom'
import {
    AutoCompleteInput,
    ButtonContainer,
    DropDown,
    RadioButtons,
    TextInput,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { Nullable, yup } from 'src/utilities'
import {
    IFilterCarInsurance,
    IMotorPremiumMasterList,
} from 'src/utilities/types/motorInsurance.types'
import { useVehicleFilter } from '../hooks'
import {
    filterOpNCB,
    filterOpTenure,
    filterOpType,
} from '../motorInsurance.constant'

export const SortMotorDialog = ({
    isSortDialogOpen,
    handleSortDialog,
    sortValue,
    handleSortChange,
}: {
    isSortDialogOpen: boolean
    handleSortDialog: () => void
    sortValue: 'IDV - High to Low' | 'Premium - Low to High'
    handleSortChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}) => (
    <Drawer
        open={isSortDialogOpen}
        onClose={handleSortDialog}
        anchor="bottom"
        PaperProps={{
            sx: {
                borderRadius: 5,
                padding: 1.5,
                margin: 2,
                backgroundColor: 'primary.dark',
            },
        }}
    >
        <Stack
            sx={{
                display: 'flex',
                flexDirection: 'row',
                gap: 2,
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <Typography variant="h4" sx={{ flex: 1, fontWeight: '700' }}>
                Sort By
            </Typography>
            <IconButton onClick={handleSortDialog} type="button">
                <Close />
            </IconButton>
        </Stack>

        <RadioGroup
            name="sort-group"
            value={sortValue}
            onChange={handleSortChange}
        >
            <FormControlLabel
                value="IDV - High to Low"
                control={<Radio color="secondary" />}
                sx={{
                    '& .MuiButtonBase-root': {
                        color: 'common.white',
                    },
                    marginRight: 0,
                    padding: '8px 0',
                }}
                label="IDV - High to Low"
            />

            <Divider />

            <FormControlLabel
                value="Premium - Low to High"
                control={<Radio color="secondary" />}
                sx={{
                    '& .MuiButtonBase-root': {
                        color: 'common.white',
                    },
                }}
                label="Premium - Low to High"
            />
        </RadioGroup>
    </Drawer>
)

export const FilterMotorDialog = ({
    isFilterDialogOpen,
    setIsFilterDialogOpen,
    handleFilterDialog,
    setFilterCarInsurance,
    setMotorPremiumMasterList,
    motorPremiumMasterList,
}: {
    isFilterDialogOpen: boolean
    setIsFilterDialogOpen: React.Dispatch<SetStateAction<boolean>>
    handleFilterDialog: () => void
    setFilterCarInsurance: React.Dispatch<
        SetStateAction<Nullable<IFilterCarInsurance>>
    >
    setMotorPremiumMasterList: React.Dispatch<
        SetStateAction<Nullable<IMotorPremiumMasterList[]>>
    >
    motorPremiumMasterList: Nullable<IMotorPremiumMasterList[]>
}) => {
    const { isMobile, isDesktop } = useViewPort()
    const { prevInsureList } = useVehicleFilter()

    const newOptions = prevInsureList?.map((company) => ({
        label: company.companyname,
        value: company.companyid,
    }))

    const idvValues = motorPremiumMasterList?.map((offer) =>
        parseFloat(
            offer.additionalField.find((field) => field.key === 'IDV')?.value ??
                '0'
        )
    )

    const maxIDV = Math.max(...(idvValues ?? []))
    const minIDV = Math.min(...(idvValues ?? []))
    const filterOpIdv = [
        { label: `Lowest (₹${minIDV})`, value: minIDV },
        { label: `Highest (₹${maxIDV})`, value: maxIDV },
        { label: 'Choose Yours (Enter Value)', value: 'Choose Yours' },
    ]
    const filterForm = useForm({
        defaultValues: {
            type: '',
            tenure: '',
            idv: '',
            customIDV: 0,
            ncb: '',
            previousPolicyExpired: '',
            claiminPreviousPolicy: '',
            insurer: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                type: yup.string(),
                tenure: yup.string(),
                idv: yup.string(),
                customIDV: yup.number().when('idv', {
                    is: (value: string) => value === 'Choose Yours',
                    then: (schema) =>
                        schema
                            .min(minIDV, 'Enter Vaild MINIDV')
                            .max(maxIDV, 'Enter Vaild MAXIDV'),
                }),
                ncb: yup.string(),
                previousPolicyExpired: yup.string(),
                claiminPreviousPolicy: yup.string(),
                insurer: yup.string(),
            })
        ),
    })

    const handleFilterSubmit = async () => {
        const isValid = await filterForm.trigger()
        if (!isValid) {
            return false
        }
        filterForm.handleSubmit((values) => {
            setIsFilterDialogOpen(false)
            setMotorPremiumMasterList(null)
            setFilterCarInsurance(values)
        })()
    }
    const { motor } = useParams()
    return (
        <Dialog
            open={isFilterDialogOpen}
            onClose={handleFilterDialog}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
            PaperProps={{
                sx: {
                    backgroundColor: 'common.black',
                },
            }}
        >
            <FilterSortDialogStyles>
                <DialogTitle>
                    <Stack
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                        gap={2}
                    >
                        <Typography variant="h5">
                            Filter - {motor} Insurance
                        </Typography>
                        <IconButton
                            onClick={() => {
                                setIsFilterDialogOpen(false)
                                setMotorPremiumMasterList(null)
                            }}
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <Container>
                    <FormProvider {...filterForm}>
                        <Stack sx={{ mb: 10, gap: 2 }}>
                            <RadioButtons
                                label="Type"
                                name="type"
                                divider
                                variant="light"
                                options={filterOpType.map((item) => ({
                                    label: item,
                                    value: item,
                                }))}
                                className="filter-inputs"
                            />
                            <RadioButtons
                                label="Tenure"
                                name="tenure"
                                divider
                                variant="light"
                                options={filterOpTenure.map((item) => ({
                                    label: item,
                                    value: item,
                                }))}
                                className="filter-inputs"
                            />
                            <RadioButtons
                                label="IDV"
                                name="idv"
                                divider
                                variant="light"
                                options={filterOpIdv.map((item) => ({
                                    label: item.label,
                                    value: item.value,
                                }))}
                                className="filter-inputs"
                            />
                            {filterForm.watch('idv')?.toLowerCase() ===
                                'choose yours' && (
                                <Box sx={{ ml: 2 }}>
                                    <TextInput
                                        name="customIDV"
                                        label="Custom IDV"
                                        placeholder="Enter Custom IDV"
                                        variant="light"
                                        sx={{
                                            backgroundColor: 'primary.dark',
                                        }}
                                        type="number"
                                    />
                                </Box>
                            )}
                            <DropDown
                                name="ncb"
                                label="NCB"
                                placeholder="Select NCB"
                                options={filterOpNCB.map((item) => ({
                                    label: item,
                                    value: item,
                                }))}
                                variant="light"
                                sx={{
                                    borderRadius: 4,
                                    backgroundColor: 'primary.dark',
                                }}
                            />
                            <RadioButtons
                                label="Previous Policy Expired"
                                name="previousPolicyExpired"
                                divider
                                variant="light"
                                options={[
                                    {
                                        label: 'Yes',
                                        value: 'Yes',
                                    },
                                    {
                                        label: 'No',
                                        value: 'No',
                                    },
                                ]}
                                className="filter-inputs horizontal"
                            />
                            {filterForm
                                .watch('previousPolicyExpired')
                                ?.toLowerCase() === 'no' && (
                                <>
                                    <RadioButtons
                                        label="Claims in Previous Policy"
                                        name="claiminPreviousPolicy"
                                        divider
                                        variant="light"
                                        options={[
                                            {
                                                label: 'Yes',
                                                value: 'Yes',
                                            },
                                            {
                                                label: 'No',
                                                value: 'No',
                                            },
                                        ]}
                                        className="filter-inputs horizontal"
                                    />
                                    <AutoCompleteInput
                                        variant="dark"
                                        name="insurer"
                                        label="Insurer"
                                        placeholder="Any"
                                        options={newOptions}
                                        sx={{
                                            backgroundColor: 'primary.dark',
                                            borderRadius: 4,
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: 4,
                                                backgroundColor: 'primary.dark',
                                            },
                                            '& .MuiAutocomplete-popupIndicator':
                                                {
                                                    transform: 'none',
                                                },
                                        }}
                                        popupIcon={<Search />}
                                    />
                                </>
                            )}
                        </Stack>
                        <ButtonContainer
                            sx={{
                                gap: 1.5,
                                position: isDesktop ? 'relative' : 'fixed',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                backgroundColor: isDesktop
                                    ? 'none'
                                    : 'common.black',
                                padding: 2,
                                justifyContent: isDesktop
                                    ? 'flex-end'
                                    : 'center',
                                marginTop: isDesktop ? 2 : 0,
                                alignItems: 'center',
                                flexDirection: 'row',
                            }}
                        >
                            <Button
                                sx={{ color: 'common.white', flex: 1 }}
                                variant="text"
                                onClick={() => filterForm.reset()}
                            >
                                Reset Filters
                            </Button>
                            <Button
                                sx={{ color: 'common.white', flex: 1 }}
                                variant="contained"
                                type="submit"
                                onClick={handleFilterSubmit}
                            >
                                See results
                            </Button>
                        </ButtonContainer>
                    </FormProvider>
                </Container>
            </FilterSortDialogStyles>
        </Dialog>
    )
}

const FilterSortDialogStyles = styled(Box)(({ theme }) => ({
    '.filter-inputs': {
        gap: 0,
        padding: theme.spacing(1),
        backgroundColor: theme.palette.primary.dark,

        '&.horizontal': {
            flexDirection: 'row',
            gap: theme.spacing(1),
            padding: 0,
            '& .radio-button.dark': {
                borderRadius: theme.spacing(4),
                backgroundColor: theme.palette.primary.dark,
            },
            backgroundColor: theme.palette.common.black,
        },
    },
}))
