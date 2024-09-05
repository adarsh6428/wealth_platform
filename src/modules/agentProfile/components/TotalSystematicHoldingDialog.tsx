import {
    KeyboardDoubleArrowDown,
    KeyboardDoubleArrowRight,
    KeyboardDoubleArrowUp,
    Search,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Divider,
    Drawer,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { SetStateAction, useState } from 'react'
import { UseMutationResult } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header, InputWrapper } from 'src/components'
import {
    handleDownloadFile,
    IGetSPHoldings,
    InvestmentDetail,
    Nullable,
    SPreportinput,
} from 'src/utilities'
import { CustomerSPHoldingCard } from './CustomerSPHoldingCard'

interface ISystematicHoldingDialogProps {
    type: string
    SPData: Nullable<IGetSPHoldings>
    getGenerateSystematicInvestmentsReport: UseMutationResult<
        AxiosResponse,
        unknown,
        SPreportinput,
        unknown
    >
    docPath: Nullable<string>
}

export const TotalSystematicHoldingDialog: React.FC<
    ISystematicHoldingDialogProps
> = ({ type, SPData, getGenerateSystematicInvestmentsReport, docPath }) => {
    const theme = useTheme()
    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate()
    const { agentId } = useParams()
    const handleShowDialog = () => {
        navigate(-1)
    }

    const allinvestmentsDetails = SPData?.investmentsDeatils ?? []

    type GroupedSPData = Record<string, InvestmentDetail[]>

    const groupSPData: GroupedSPData = allinvestmentsDetails?.reduce(
        (acc: GroupedSPData, item) => {
            if (item.parent && item.parent.customerId) {
                if (!acc[item.parent.customerId]) {
                    acc[item.parent.customerId] = []
                }
                acc[item.parent.customerId].push(item)
            }
            return acc
        },
        {} as GroupedSPData
    )

    const [searchValue, setSearchValue] = useState<string>('')
    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const filterDataByCustomerName = (searchValue: string) => {
        if (!searchValue) return groupSPData

        const lowerCaseSearchValue = searchValue.toLowerCase()

        const filteredData = Object.entries(groupSPData).reduce(
            (acc: GroupedSPData, [customerId, investmentDetails]) => {
                const matches = investmentDetails.filter(
                    (detail) =>
                        detail.parent &&
                        detail.parent.customerName
                            .toLowerCase()
                            .includes(lowerCaseSearchValue)
                )

                if (matches.length > 0) {
                    acc[customerId] = matches
                }
                return acc
            },
            {} as GroupedSPData
        )

        return filteredData
    }

    const filteredGroupSPData = filterDataByCustomerName(searchValue)

    const getChipIcon = (type: string) => {
        switch (type) {
            case 'SIP':
                return <KeyboardDoubleArrowUp color="secondary" />
            case 'STP':
                return <KeyboardDoubleArrowRight color="secondary" />
            case 'SWP':
                return <KeyboardDoubleArrowDown color="secondary" />
            default:
                return <KeyboardDoubleArrowDown color="secondary" />
        }
    }

    const handleSPDownloadReport = () => {
        getGenerateSystematicInvestmentsReport.mutate(
            {
                customerid: null,
                userid: agentId ?? '',
                transcationtype: type,
            },
            {
                onSuccess: async (res) => {
                    const resData = res?.data?.response
                    if (!resData) return
                    try {
                        const blob = await fetch(resData).then((r) => r.blob())
                        handleDownloadFile(blob, `total${type}sReport`)
                    } catch (error) {
                        console.log(error)
                    }
                },
            }
        )
    }

    return (
        <Drawer
            open={searchParams.get('type') === type}
            onClose={handleShowDialog}
            anchor="right"
            PaperProps={{
                style: {
                    width: '100%',
                    background: theme.palette.common.black,
                },
            }}
        >
            <Container sx={{ px: 0 }}>
                <Header
                    options={{
                        text: {
                            title: `Total ${type}s`,
                        },
                        iconAction: {
                            primary: () => handleShowDialog(),
                        },
                    }}
                />
                <Stack
                    bgcolor="background.paper"
                    direction="column"
                    gap={2}
                    p={2}
                >
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack gap={1}>
                            <Typography variant="body1">
                                Total {type}s
                            </Typography>
                            <Typography variant="h4">
                                {SPData?.totalcount ?? 0}
                            </Typography>
                        </Stack>
                        <Box
                            sx={{
                                borderRadius: 10,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                bgcolor: 'primary.dark',
                                padding: 2,
                            }}
                        >
                            {getChipIcon(type)}
                        </Box>
                    </Stack>

                    <Divider />
                    <Typography variant="body2">
                        Across {SPData?.totalClients ?? 0} Clients
                    </Typography>
                </Stack>

                <Stack my={1} m={2} mb={50} gap={2}>
                    <InputWrapper label="Search">
                        <OutlinedInput
                            type="text"
                            sx={{
                                backgroundColor: 'background.paper',
                                borderRadius: 1.5,
                            }}
                            onChange={handleSearchInput}
                            endAdornment={<Search color="secondary" />}
                            placeholder="Search by Customer Name"
                        />
                    </InputWrapper>

                    <Stack gap={2} mb={10}>
                        {Object.entries(filteredGroupSPData).map(
                            ([customerId, investmentDetails]) => (
                                <Stack key={customerId} gap={2}>
                                    {investmentDetails.map((detail) => (
                                        <CustomerSPHoldingCard
                                            key={customerId}
                                            data={detail}
                                            customerId={customerId}
                                            type={type}
                                            showTag={
                                                investmentDetails.length > 1
                                            }
                                        />
                                    ))}
                                </Stack>
                            )
                        )}
                    </Stack>
                </Stack>

                <ButtonContainer
                    sx={{
                        p: 2,
                        bottom: '0',
                        position: 'fixed',
                    }}
                >
                    <Button
                        onClick={() => handleSPDownloadReport()}
                        sx={{
                            flex: {
                                xs: 1,
                                md: 'none',
                            },
                            color: 'common.white',
                            borderColor: 'common.white',
                        }}
                        variant="outlined"
                        color="secondary"
                        disabled={SPData?.totalcount === 0}
                    >
                        DOWNLOAD REPORT
                    </Button>
                </ButtonContainer>
            </Container>
        </Drawer>
    )
}
