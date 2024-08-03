import {
    Category,
    ChevronRight,
    EditNote,
    OpenInFullOutlined,
    Search,
    SearchOutlined,
    Share,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Container,
    Divider,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header, InputWrapper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useMotorInsuranceContext } from 'src/providers'
import {
    AddOnsDialog,
    FilterMotorDialog,
    MotorOfferCard,
    SortMotorDialog,
} from '.'
import { useVehicle } from '../hooks'

export const MotorOffersList = () => {
    const navigate = useNavigate()
    const { addOnsFeature } = useMotorInsuranceContext()
    const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false)
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)
    const { isDesktop } = useViewPort()
    const [searchValue, setSearchValue] = useState<string>('')
    const [vehicleInspection, setVehicleInspection] = useState(false)
    const [currentPage, setCurrentPage] = useState(0)
    const theme = useTheme()
    const { motor } = useParams()
    const {
        getProductMaster,
        motorPremiumMasterList,
        setMotorPremiumMasterList,
        addOnDialogOpen,
        setAddOnDialogOpen,
        setFilterCarInsurance,
        filterCarInsurance,
        isFilterDialogOpen,
        setIsFilterDialogOpen,
        getMotorPremiumMaster,
        updateProductSuggestionsLog,
    } = useVehicle()

    const [sortValue, setSortValue] = useState<
        'IDV - High to Low' | 'Premium - Low to High'
    >('IDV - High to Low')
    const handleSortChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSortValue(
            event.target.value as 'IDV - High to Low' | 'Premium - Low to High'
        )
    }

    const handleSearchIconClick = () => {
        setIsSearchExpanded(!isSearchExpanded)
    }

    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleSortDialog = () => {
        setIsSortDialogOpen((p) => !p)
    }

    const handleFilterDialog = () => {
        setIsFilterDialogOpen((p) => !p)
    }

    const sortedOffersList = [...(motorPremiumMasterList ?? [])]
        .filter(
            (card) =>
                card.companyName
                    .toLowerCase()
                    .includes(searchValue.toLowerCase()) ||
                card.productID.toLowerCase().includes(searchValue.toLowerCase())
        )
        .sort((a, b) => {
            if (sortValue === 'IDV - High to Low') {
                return (
                    parseFloat(
                        b?.additionalField?.find((field) => field.key === 'IDV')
                            ?.value ?? '0'
                    ) -
                    parseFloat(
                        a?.additionalField?.find((field) => field.key === 'IDV')
                            ?.value ?? '0'
                    )
                )
            }
            return (
                parseFloat(a?.finalPremium ?? '0') -
                parseFloat(b?.finalPremium ?? '0')
            )
        })
    const { vehicleData } = useMotorInsuranceContext()

    if (getProductMaster.isLoading)
        return <CircularProgress sx={{ alignSelf: 'center' }} />

    const itemsPerPage = 3

    const handleNextPage = () => {
        setCurrentPage((prevPage) => prevPage + 1)
    }

    const startIndex = currentPage * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const currentOffers = sortedOffersList.slice(startIndex, endIndex)

    return (
        <>
            <Header
                options={{
                    text: {
                        title: `${motor} Insurance`,
                        subtitle: `${vehicleData.make} ${vehicleData.model} ${vehicleData.fueltype}`,
                    },
                    icon: {
                        secondary: <EditNote />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                        secondary: () =>
                            setVehicleInspection(!vehicleInspection),
                    },
                }}
            />

            <Stack
                sx={{
                    p: 2,
                    backgroundColor: 'primary.dark',
                    overflow: 'auto',
                    gap: 2,
                    flexDirection: 'row',
                    whiteSpace: 'nowrap',
                }}
            >
                <Stack gap={0.5} sx={{ mr: 4 }}>
                    <Typography variant="body1">Type</Typography>
                    <Typography variant="h6">
                        {filterCarInsurance?.type ?? 'Comprehensive'}
                    </Typography>
                </Stack>
                <Divider orientation="vertical" variant="middle" flexItem />
                <Stack gap={0.5} sx={{ mr: 4 }}>
                    <Typography variant="body1">Tenure</Typography>
                    <Typography variant="h6">
                        {filterCarInsurance?.tenure ?? '1Y'}
                    </Typography>
                </Stack>
                <Divider orientation="vertical" variant="middle" flexItem />
                <Stack gap={0.5} sx={{ mr: 4 }}>
                    <Typography variant="body1">IDV</Typography>
                    <Typography variant="h6">
                        {filterCarInsurance?.idv ?? 'Lowest'}
                    </Typography>
                </Stack>
                <Divider orientation="vertical" variant="middle" flexItem />
                <Stack gap={0.5} sx={{ mr: 4 }}>
                    <Typography variant="body1">NCB</Typography>
                    <Typography variant="h6">
                        {filterCarInsurance?.ncb ?? '20%'}
                    </Typography>
                </Stack>
                <Divider orientation="vertical" variant="middle" flexItem />
                <Stack gap={0.5} sx={{ mr: 4 }}>
                    <Typography variant="body1">
                        Prev. Policy Expired
                    </Typography>
                    <Typography variant="h6">
                        {filterCarInsurance?.previousPolicyExpired ?? 'No'}
                    </Typography>
                </Stack>
                <Divider orientation="vertical" variant="middle" flexItem />
                <Stack gap={0.5} sx={{ mr: 4 }}>
                    <Typography variant="body1">
                        Claims in Prev. Policy
                    </Typography>
                    <Typography variant="h6">
                        {filterCarInsurance?.claiminPreviousPolicy ?? 'No'}
                    </Typography>
                </Stack>
            </Stack>

            <Container sx={{ mt: 3 }}>
                <Stack sx={{ gap: 2, mb: 10 }}>
                    {/* <Card
                        sx={{
                            backgroundColor: 'warning.light',
                            p: 2,
                            borderRadius: 3,
                        }}
                    >
                        <Stack flexDirection="row" gap={1}>
                            <IconButton sx={{ p: 0 }}>
                                <ReportOutlined />
                            </IconButton>
                            <Typography variant="body2" fontWeight="700">
                                Vehicle inspection required as previous policy
                                is expired.
                            </Typography>
                        </Stack>
                    </Card> */}

                    {vehicleInspection && (
                        <Card
                            sx={{
                                p: 2,
                                borderRadius: 2,
                                backgroundColor: theme.palette.common.warning,
                            }}
                        >
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                                gap={1}
                            >
                                <Box
                                    component="img"
                                    src="/assets/icons/emergency_home.svg"
                                />
                                <Stack gap={0.5}>
                                    <Typography variant="h6" fontSize={14}>
                                        Vehicle inspection required as previous
                                        policy is expired.
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Card>
                    )}

                    <Card
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            backgroundColor: 'primary.dark',
                        }}
                    >
                        <Stack
                            flexDirection="row"
                            alignItems="center"
                            justifyContent="space-between"
                        >
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <IconButton aria-label="add-ons">
                                    <Category />
                                </IconButton>
                                <Stack gap={0.5}>
                                    <Typography variant="h6">
                                        Add-Ons
                                    </Typography>
                                    <Typography variant="body2">
                                        {addOnsFeature.length} Selected
                                    </Typography>
                                </Stack>
                            </Stack>
                            <IconButton
                                onClick={() => setAddOnDialogOpen(true)}
                                aria-label="openoutlined"
                            >
                                <OpenInFullOutlined />
                            </IconButton>
                        </Stack>
                    </Card>

                    <Stack
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                        gap={2}
                    >
                        <Typography variant="h4">
                            {motorPremiumMasterList?.length} Offers Found!
                        </Typography>
                        <Box>
                            <IconButton
                                onClick={handleSearchIconClick}
                                aria-label="search"
                            >
                                <Search />
                            </IconButton>
                            <IconButton aria-label="share">
                                <Share />
                            </IconButton>
                        </Box>
                    </Stack>

                    {isSearchExpanded && (
                        <InputWrapper label="">
                            <OutlinedInput
                                type="text"
                                sx={{
                                    backgroundColor: 'background.paper',
                                    borderRadius: 1.5,
                                }}
                                value={searchValue}
                                onChange={handleSearchInput}
                                endAdornment={
                                    <SearchOutlined color="secondary" />
                                }
                                placeholder="Search"
                            />
                        </InputWrapper>
                    )}

                    {currentOffers.length !== 0 ? (
                        <>
                            {currentOffers?.map((offer) => (
                                <MotorOfferCard
                                    key={offer.productID}
                                    offer={offer}
                                    getMotorPremiumMaster={
                                        getMotorPremiumMaster
                                    }
                                    updateProductSuggestionsLog={
                                        updateProductSuggestionsLog
                                    }
                                />
                            ))}
                            <Stack
                                flexDirection="row"
                                justifyContent="center"
                                onClick={handleNextPage}
                            >
                                <Typography
                                    variant="body1"
                                    fontWeight={700}
                                    sx={{ textDecoration: 'underline' }}
                                >
                                    Next Page
                                </Typography>
                                <ChevronRight />
                            </Stack>
                        </>
                    ) : (
                        <Typography variant="body2" textAlign="center">
                            Found no result
                        </Typography>
                    )}
                </Stack>

                <ButtonContainer
                    sx={{
                        gap: 1.5,
                        position: isDesktop ? 'relative' : 'fixed',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        backgroundColor: isDesktop ? 'none' : 'common.black',
                        padding: 1,
                        justifyContent: isDesktop ? 'flex-end' : 'center',
                        marginTop: isDesktop ? 2 : 0,
                        alignItems: 'center',
                        flexDirection: 'row',
                    }}
                >
                    <Button
                        sx={{ color: 'common.white', flex: 1 }}
                        variant="text"
                        onClick={handleFilterDialog}
                    >
                        Filters
                    </Button>
                    <Button
                        sx={{ color: 'common.white', flex: 1 }}
                        variant="text"
                        onClick={handleSortDialog}
                    >
                        Sort
                    </Button>
                </ButtonContainer>
            </Container>

            <SortMotorDialog
                isSortDialogOpen={isSortDialogOpen}
                handleSortDialog={handleSortDialog}
                sortValue={sortValue}
                handleSortChange={handleSortChange}
            />

            <FilterMotorDialog
                isFilterDialogOpen={isFilterDialogOpen}
                setIsFilterDialogOpen={setIsFilterDialogOpen}
                handleFilterDialog={handleFilterDialog}
                setFilterCarInsurance={setFilterCarInsurance}
                setMotorPremiumMasterList={setMotorPremiumMasterList}
                motorPremiumMasterList={motorPremiumMasterList}
            />
            <AddOnsDialog
                open={addOnDialogOpen}
                setOpen={setAddOnDialogOpen}
                setMotorPremiumMasterList={setMotorPremiumMasterList}
            />
        </>
    )
}
