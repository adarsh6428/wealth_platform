import { ArrowBack, Edit, ExpandMore, MoreVert } from '@mui/icons-material'
import {
    Button,
    Card,
    Collapse,
    Container,
    IconButton,
    List,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import Box from '@mui/material/Box'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Header, InfoFooter } from 'src/components'
import { useUpdateJourneyStatus } from 'src/modules/lifeInsurance/hooks/useUpdateJourneyStatus'
import { UploadDocumentsPage } from 'src/modules/uploadDocument'
import { useCountryContext, useCustomerContext } from 'src/providers'
import { ControlTypeEnum } from 'src/providers/proposal/types'
import { useReviewProposalForm } from '../hooks'
import { GenericProposalField } from './GenericProposalField'
import { RepeaterCard } from './RepeaterCard'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box
                    sx={{
                        margin: 2,
                    }}
                >
                    {children}
                </Box>
            )}
        </div>
    )
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    }
}

export function ReviewProposal() {
    const {
        handleAccordionChange,
        currentTab,
        handleTabChange,
        groupAndRepeaterByPage,
        fieldsByParentId,
        expandedControlIds,
        redirectToGroup,
        pagesGroupedByStepId,
    } = useReviewProposalForm()
    const { proposalId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()
    const productId = searchParams.get('productId') ?? ''
    const quotationId = searchParams.get('quotationId') ?? ''
    const { customerId, insuranceType } = useParams()
    const { symbol } = useCountryContext()
    const navigate = useNavigate()
    const theme = useTheme()
    const updateJourneyStatusMutation = useUpdateJourneyStatus()
    const [openPaymentSuccessDialog, setOpenPaymentSuccessDialog] =
        useState<boolean>(false)

    const { customerData } = useCustomerContext()

    return (
        <Container sx={{ padding: 0, height: '100dvh' }}>
            <Stack height="100%">
                <Header
                    options={{
                        text: {
                            title: 'Proposal Form',
                            subtitle: `${customerData?.mobileNo} | ${customerData?.fullName}`,
                        },
                        icon: {
                            primary: <ArrowBack />,
                            secondary: <MoreVert />,
                        },
                        iconAction: {
                            primary: () => navigate(-1),
                        },
                    }}
                />
                <Box
                    sx={{
                        backgroundColor: theme.palette.background.paper,
                        padding: 2,
                        fontSize: 20,
                        fontWeight: 'fontWeightBold',
                    }}
                >
                    Review Proposal Form
                </Box>
                <Box sx={{ width: '100%', flex: 1 }}>
                    <Box
                        sx={{
                            borderBottom: 1,
                            borderColor: 'divider',
                            backgroundColor: theme.palette.background.paper,
                            color: 'white',
                        }}
                    >
                        <Tabs
                            value={currentTab}
                            onChange={handleTabChange}
                            aria-label="Review Proposal Form"
                            centered
                            allowScrollButtonsMobile
                            variant="fullWidth"
                            scrollButtons="auto"
                            sx={{
                                color: 'white',
                                indicatorColor: 'white',
                                borderColor: 'white',
                            }}
                        >
                            <Tab
                                label="Information"
                                {...a11yProps(0)}
                                sx={{ color: 'white' }}
                            />
                            <Tab
                                label="Documents"
                                {...a11yProps(1)}
                                sx={{ color: 'white' }}
                            />
                        </Tabs>
                    </Box>
                    <CustomTabPanel value={currentTab} index={0}>
                        <List>
                            <Stack p={2} flex={1}>
                                {Object.entries(pagesGroupedByStepId ?? {}).map(
                                    ([Caption, pages]) => (
                                        <Stack key={Caption}>
                                            <Typography
                                                fontSize={22}
                                                variant="h5"
                                                textAlign="center"
                                            >
                                                {`---${Caption}---`}
                                            </Typography>
                                            {pages?.map((page) => {
                                                const title = page.StepGroupName
                                                if (page.VisibleCondition === 0)
                                                    return null
                                                return (
                                                    <Stack
                                                        gap={2}
                                                        mb={2}
                                                        key={page.ControlId}
                                                    >
                                                        <Typography
                                                            mt={1}
                                                            fontSize={18}
                                                            variant="h6"
                                                        >
                                                            {title}
                                                        </Typography>
                                                        {groupAndRepeaterByPage?.[
                                                            page.ControlId
                                                        ]?.map((group) => {
                                                            if (
                                                                group.VisibleCondition ===
                                                                0
                                                            ) {
                                                                return null
                                                            }

                                                            const isExpanded =
                                                                expandedControlIds.includes(
                                                                    group.ControlId
                                                                )
                                                            if (
                                                                group.ControlType ===
                                                                'Repeater'
                                                            ) {
                                                                return (
                                                                    <RepeaterCard
                                                                        key={
                                                                            group.ControlId
                                                                        }
                                                                        repeater={
                                                                            group
                                                                        }
                                                                        isExpanded={
                                                                            isExpanded
                                                                        }
                                                                        onToggleExpand={(
                                                                            toggle
                                                                        ) =>
                                                                            handleAccordionChange?.(
                                                                                group.ControlId
                                                                            )
                                                                        }
                                                                    />
                                                                )
                                                            }

                                                            const currentFields =
                                                                fieldsByParentId?.[
                                                                    group
                                                                        .ControlId
                                                                ] ?? []
                                                            return (
                                                                <Card
                                                                    sx={{
                                                                        p: 2,
                                                                        pb: 3,
                                                                        borderRadius: 4,
                                                                    }}
                                                                    key={
                                                                        group.ControlId
                                                                    }
                                                                >
                                                                    <Stack
                                                                        onClick={() =>
                                                                            handleAccordionChange(
                                                                                group.ControlId
                                                                            )
                                                                        }
                                                                        sx={{
                                                                            cursor: 'pointer',
                                                                        }}
                                                                        direction="row"
                                                                        justifyContent="space-between"
                                                                        alignItems="flex-start"
                                                                    >
                                                                        <Typography
                                                                            my={
                                                                                1
                                                                            }
                                                                            fontSize={
                                                                                18
                                                                            }
                                                                            variant="h6"
                                                                        >
                                                                            {
                                                                                group.Caption
                                                                            }
                                                                        </Typography>
                                                                        <IconButton>
                                                                            <ExpandMore
                                                                                sx={{
                                                                                    color: 'info.light',
                                                                                    transform:
                                                                                        isExpanded
                                                                                            ? 'rotateX(180deg)'
                                                                                            : '',
                                                                                    transition:
                                                                                        '0.2s ease',
                                                                                }}
                                                                            />
                                                                        </IconButton>
                                                                    </Stack>
                                                                    <Collapse
                                                                        in={
                                                                            isExpanded
                                                                        }
                                                                    >
                                                                        <Stack
                                                                            gap={
                                                                                2
                                                                            }
                                                                        >
                                                                            <Typography variant="body2">
                                                                                {
                                                                                    group.MainDescription
                                                                                }
                                                                            </Typography>
                                                                            {currentFields.map(
                                                                                (
                                                                                    field
                                                                                ) =>
                                                                                    field.ControlType ===
                                                                                    ControlTypeEnum.RepeaterInGroup ? null : (
                                                                                        <GenericProposalField
                                                                                            key={
                                                                                                field.ControlId
                                                                                            }
                                                                                            {...field}
                                                                                            EnableCondition={
                                                                                                0
                                                                                            }
                                                                                        />
                                                                                    )
                                                                            )}
                                                                            <Button
                                                                                sx={{
                                                                                    alignSelf:
                                                                                        'flex-end',
                                                                                }}
                                                                                startIcon={
                                                                                    <Edit />
                                                                                }
                                                                                onClick={() =>
                                                                                    redirectToGroup(
                                                                                        group.ControlId
                                                                                    )
                                                                                }
                                                                            >
                                                                                Edit
                                                                            </Button>
                                                                        </Stack>
                                                                    </Collapse>
                                                                </Card>
                                                            )
                                                        })}
                                                    </Stack>
                                                )
                                            })}
                                        </Stack>
                                    )
                                )}
                            </Stack>
                        </List>
                    </CustomTabPanel>
                    <CustomTabPanel value={currentTab} index={1}>
                        <UploadDocumentsPage />
                    </CustomTabPanel>
                </Box>
                <InfoFooter
                    title={`${symbol + (6504).toLocaleString()} /M`}
                    unitText="(inc. taxes)"
                    subtitle="Payable Premium"
                    onClick={() => {
                        if (currentTab !== 1) {
                            return handleTabChange(null, 1)
                        }
                        if (!proposalId) return
                        updateJourneyStatusMutation.mutate(
                            {
                                proposalUniqueId: proposalId,
                                stage: 'DOC',
                                status: 'CMPL',
                            },
                            {
                                onSuccess: () => {
                                    searchParams.set('isPFSubmitted', 'true')
                                    searchParams.set('proposalId', proposalId)
                                    navigate({
                                        pathname: `/${customerId}/${insuranceType}/products/${productId}/pay-premium/${quotationId}`,
                                        search: searchParams.toString(),
                                    })
                                },
                            }
                        )
                    }}
                />
            </Stack>
        </Container>
    )
}
