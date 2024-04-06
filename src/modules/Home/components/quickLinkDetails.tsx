import { Search } from '@mui/icons-material'
import {
    CircularProgress,
    Drawer,
    Stack,
    Switch,
    TextField,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CustomerDetailsCard, Header } from 'src/components'
import { useDebouncedValue, useViewPort } from 'src/hooks'
import { IQuickLinks } from 'src/utilities'
import { useQuickLinkDetail } from '..'

interface IQuickLinkProps {
    quickLink: IQuickLinks[]
}
export const QuickLinkDetailDialog = ({ quickLink }: IQuickLinkProps) => {
    const { isDesktop } = useViewPort()
    const [searchParam, setSearchParam] = useSearchParams()

    const displayValue = quickLink?.find(
        (item) => item.label === searchParam.get('quickLink')
    )
    const { searchValue, setSearchValue, searchedLeads } = useQuickLinkDetail({
        quickLinkData: displayValue?.data ?? null,
    })
    const theme = useTheme()
    const [showDetailedView, setShowDetailedView] = useState(false)
    const handleClose = () => {
        const searchParams = new URLSearchParams(searchParam)
        searchParams.delete('quickLink')
        setSearchParam(searchParams)
        setSearchValue('')
        setShowDetailedView(false)
    }
    const title = searchParam.get('quickLink')
    const handleSwitchToggle = () => {
        setShowDetailedView((p) => !p)
    }
    const isOpen = useDebouncedValue(!!searchParam.get('quickLink'), 50)

    return (
        <Drawer
            open={!!searchParam.get('quickLink')}
            onClose={handleClose}
            anchor="right"
            PaperProps={{
                sx: {
                    width: '100%',
                    backgroundColor: theme.palette.background.default,
                    maxWidth: isDesktop ? '30%' : '100%',
                },
            }}
        >
            <Header
                options={{
                    text: {
                        title: 'Clients (pre-filtered)',
                    },
                    iconAction: {
                        primary: () => handleClose(),
                    },
                }}
            />
            {displayValue?.isFetching ? (
                <CircularProgress
                    size={40}
                    color="secondary"
                    sx={{ alignSelf: 'center' }}
                />
            ) : (
                <>
                    <Stack
                        p="8px 15px"
                        bgcolor="primary.dark"
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography variant="h6">Detailed view</Typography>
                        <Switch
                            checked={showDetailedView}
                            onChange={handleSwitchToggle}
                            inputProps={{ 'aria-label': 'controlled' }}
                        />
                    </Stack>
                    <Stack direction="column" gap={2} p={2}>
                        <Stack direction="column" gap={1}>
                            <Typography variant="h4" fontWeight={800}>
                                {title}
                            </Typography>
                            <Typography variant="body2">
                                {displayValue?.count} Clients
                            </Typography>
                        </Stack>
                        <Stack>
                            <Typography variant="h6"> Search</Typography>
                            <TextField
                                sx={{ flex: 1 }}
                                placeholder="Client Name/ Number"
                                value={searchValue}
                                onChange={(e) => {
                                    setSearchValue(e.target.value)
                                }}
                                InputProps={{
                                    endAdornment: <Search fontSize="large" />,
                                    style: {
                                        backgroundColor:
                                            theme.palette.background.paper,
                                        borderRadius: 14,
                                    },
                                }}
                            />
                        </Stack>
                        {!isOpen && !!searchParam.get('quickLink') && (
                            <Stack alignItems="center" justifyContent="center">
                                <CircularProgress />
                            </Stack>
                        )}
                        {isOpen &&
                            searchedLeads?.map((item, index) => {
                                const userDetails = [
                                    item?.gender?.toUpperCase(),
                                    item.smokingstatus
                                        ? 'Smoker'
                                        : 'Non-Smoker',
                                    item.city,
                                    item.marritalstatus,
                                ]
                                const redirectionUrl = `/${item.customerId}${displayValue?.redirectTo}`

                                return (
                                    <CustomerDetailsCard
                                        redirectionUrl={redirectionUrl}
                                        key={
                                            // eslint-disable-next-line react/no-array-index-key
                                            item.customerId +
                                            item.fullName +
                                            item.planName +
                                            item.dob +
                                            index
                                        }
                                        showDetailedView={showDetailedView}
                                        customerDetails={{
                                            name: item.fullName,
                                            customerId: item.customerId ?? '',
                                            dob: item.dob,
                                            userDetails: userDetails.join(','),
                                            lastInteraction:
                                                item.lastInteracted,
                                            isEmailAvailable: !!item.email,
                                            isMobileAvailable: !!item.mobile,
                                            createdOn: item.createdOn,
                                            isFnaDone:
                                                item.fnacompleted === '1',
                                            isGoalDone:
                                                item.goalcompleted === '1',
                                            productsSold: 0,
                                            addedBy: item.addedby,
                                            emailId: item.email,
                                            phoneNumber: item.mobile,
                                        }}
                                    />
                                )
                            })}
                    </Stack>
                </>
            )}
        </Drawer>
    )
}
