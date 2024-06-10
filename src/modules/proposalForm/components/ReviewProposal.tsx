import { ArrowBack, MoreVert } from '@mui/icons-material'
import { Container, List, Stack, Typography, useTheme } from '@mui/material'
import Box from '@mui/material/Box'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { Header, InfoFooter } from 'src/components'
import { useCountryContext, useCustomerContext } from 'src/providers'
import { useReviewProposalForm } from '../hooks'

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
        currentStepGroupPages,
        handleAccordionChange,
        tabValue,
        handleTabChange,
        groupAndRepeaterByPage,
        fieldsByParentId,
        proposalForm,
    } = useReviewProposalForm()

    const { symbol } = useCountryContext()
    const navigate = useNavigate()
    const theme = useTheme()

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
                            value={tabValue}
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
                    <CustomTabPanel value={tabValue} index={0}>
                        <List>
                            <Stack p={2} flex={1}>
                                {currentStepGroupPages?.map((page, index) => {
                                    const title = page.StepGroupName
                                    if (page.VisibleCondition === 0) return null
                                    return (
                                        <Stack
                                            gap={2}
                                            mb={2}
                                            key={page.ControlId}
                                        >
                                            {index === 0 && (
                                                <>
                                                    <Typography
                                                        mt={1}
                                                        fontSize={18}
                                                        variant="h6"
                                                    >
                                                        {title}
                                                    </Typography>
                                                    <Typography
                                                        sx={{
                                                            display:
                                                                '-webkit-box',
                                                            '-webkit-box-orient':
                                                                'vertical',
                                                            '-webkit-line-clamp':
                                                                '2',
                                                            overflow: 'hidden',
                                                        }}
                                                        variant="caption"
                                                    >
                                                        {page.MainDescription}
                                                    </Typography>
                                                </>
                                            )}
                                            {groupAndRepeaterByPage?.[
                                                page.ControlId
                                            ]?.map((group) => {
                                                if (
                                                    group.ControlType ===
                                                    'Repeater'
                                                ) {
                                                    return (
                                                        <></>
                                                        // <RepeaterCardView />
                                                        // TODO : shift the code to a new component for repeater
                                                    )
                                                }
                                                return (
                                                    <Stack
                                                        key={group.ControlId}
                                                        gap={2}
                                                    >
                                                        <Typography variant="h6">
                                                            {group.Caption}
                                                        </Typography>
                                                        {fieldsByParentId?.[
                                                            group.ControlId
                                                        ]?.map((field) => (
                                                            <Stack
                                                                key={
                                                                    field.ControlId
                                                                }
                                                                gap={1}
                                                            >
                                                                <Typography variant="subtitle1">
                                                                    {
                                                                        field.Caption
                                                                    }
                                                                </Typography>
                                                                <Typography variant="body1">
                                                                    {proposalForm.getValues(
                                                                        field.ControlId
                                                                    )}
                                                                </Typography>
                                                            </Stack>
                                                        ))}
                                                    </Stack>
                                                )
                                            })}
                                        </Stack>
                                    )
                                })}
                            </Stack>
                        </List>
                    </CustomTabPanel>
                </Box>
                <InfoFooter
                    title={`${symbol + (6504).toLocaleString()} /M`}
                    unitText="(inc. taxes)"
                    subtitle="Payable Premium"
                    onClick={() => navigate('/life-insurance/payment-success')}
                />
            </Stack>
        </Container>
    )
}

//  ;<List>
//      {currentStepGroupPages}
//      <Box
//          sx={{
//              p: 2,
//              backgroundColor: theme.palette.background.paper,
//              borderRadius: 5,
//              marginY: 1,
//          }}
//      >
//          <ListItemButton
//              onClick={() => handleAccordionChange('info')}
//              sx={{ padding: 0, margin: 0 }}
//          >
//              <Box
//                  display="flex"
//                  alignContent="center"
//                  alignItems="center"
//                  width="100%"
//              >
//                  <Box flexGrow={1} fontWeight="fontWeightBold">
//                      Personal Information
//                  </Box>
//                  <Box flexShrink={1}>
//                      <KeyboardArrowDown />
//                  </Box>
//              </Box>
//          </ListItemButton>
//          <Collapse in={}>
//              <Box mt={2}>Full Name</Box>
//              <Box fontWeight="fontWeightBold">{customerData?.fullName}</Box>
//              <Box mt={2}>Date of Birth</Box>
//              <Box fontWeight="fontWeightBold">
//                  {format(new Date(customerData?.dob ?? ''), 'dd/MM/yy')}
//              </Box>
//              <Box mt={2}>Gender</Box>
//              <Box fontWeight="fontWeightBold">{customerData?.gender}</Box>
//              <Box mt={2}>Address</Box>
//              <Box fontWeight="fontWeightBold">customerAddress</Box>
//          </Collapse>
//      </Box>

//      <Box
//          sx={{
//              p: 2,
//              backgroundColor: theme.palette.background.paper,
//              borderRadius: 5,
//              marginY: 2,
//          }}
//      >
//          <ListItemButton
//              onClick={() => setInfoPanel('addInfo')}
//              sx={{ padding: 0, margin: 0 }}
//          >
//              <Box
//                  display="flex"
//                  alignContent="center"
//                  alignItems="center"
//                  width="100%"
//              >
//                  <Box flexGrow={1} fontWeight="fontWeightBold">
//                      Additional Information
//                  </Box>
//                  {infoPanel !== 'addInfo' && (
//                      <Box flexShrink={1}>
//                          <KeyboardArrowDown />
//                      </Box>
//                  )}
//              </Box>
//          </ListItemButton>
//          {/* <Collapse in={infoPanel === 'addInfo'}>
//                                     <Box mt={2}>Full Name</Box>
//                                     <Box fontWeight="fontWeightBold">
//                                         {customerData?.fullName}
//                                     </Box>
//                                     <Box mt={2}>Date of Birth</Box>
//                                     <Box fontWeight="fontWeightBold">
//                                         {format(
//                                             new Date(customerData?.dob ?? ''),
//                                             'dd/MM/yy'
//                                         )}
//                                     </Box>
//                                     <Box mt={2}>Gender</Box>
//                                     <Box fontWeight="fontWeightBold">
//                                         {customerData?.gender}
//                                     </Box>
//                                     <Box mt={2}>Address</Box>
//                                     <Box fontWeight="fontWeightBold">
//                                         {customerAddress}
//                                     </Box>
//                                 </Collapse> */}
//      </Box>

//      <Box
//          sx={{
//              p: 2,
//              backgroundColor: theme.palette.background.paper,
//              borderRadius: 5,
//              marginY: 1,
//          }}
//      >
//          <ListItemButton
//              onClick={() => setInfoPanel('healthInfo')}
//              sx={{ padding: 0, margin: 0 }}
//          >
//              <Box
//                  display="flex"
//                  alignContent="center"
//                  alignItems="center"
//                  width="100%"
//              >
//                  <Box flexGrow={1} fontWeight="fontWeightBold">
//                      Health Questions
//                  </Box>
//                  {infoPanel !== 'healthInfo' && (
//                      <Box flexShrink={1}>
//                          <KeyboardArrowDown />
//                      </Box>
//                  )}
//              </Box>
//          </ListItemButton>
//          <Collapse in={infoPanel === 'healthInfo'}>
//              <Box mt={2}>Full Name</Box>
//              <Box fontWeight="fontWeightBold">{customerData?.fullName}</Box>
//              <Box mt={2}>Date of Birth</Box>
//              <Box fontWeight="fontWeightBold">
//                  {format(new Date(customerData?.dob ?? ''), 'dd/MM/yy')}
//              </Box>
//              <Box mt={2}>Gender</Box>
//              <Box fontWeight="fontWeightBold">{customerData?.gender}</Box>
//              <Box mt={2}>Address</Box>
//              {/* <Box fontWeight="fontWeightBold">
//                                         {customerAddress}
//                                     </Box> */}
//          </Collapse>
//      </Box>
//  </List>
