import { yupResolver } from '@hookform/resolvers/yup'
import { NotificationsActiveOutlined } from '@mui/icons-material'
import { Button, Chip, useTheme } from '@mui/material'
import { GridColDef, GridRowParams } from '@mui/x-data-grid'
import { AxiosError, AxiosResponse } from 'axios'
import { SetStateAction, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers/authAgentManager'
import {
    HiringAgentData,
    RoleMasterData,
    onBoardAgentSchema,
} from 'src/utilities'
import { useSendOnboarding } from '.'
import { StatusColors, chipStatusColors } from '..'

interface Label {
    labelCode: string
    labelCount: number
}

interface IAgentMasterValues {
    pageName: string
    stageCode: string
    pageIndex: string
    pageSize: string
    loggedUserID: string
}

export const useMasterAgentData = () => {
    const theme = useTheme()
    const [searchParams, setSearchParams] = useSearchParams()
    const [masterAgentData, setMasterAgentData] = useState<HiringAgentData[]>(
        []
    )
    const [tabValue, setTabValue] = useState<string>('1')
    const [searchValue, setSearchValue] = useState<string>('')

    const [hiringUserDrawerOpen, setHiringUserDrawerOpen] =
        useState<boolean>(false)
    const [currentSelectedAgent, setCurrentSelectedAgent] =
        useState<string>('1')
    // const [pageIndex, setPageIndex] = useState('0')
    const [isKycDetailsOpen, setIsKycDetailsOpen] = useState<boolean>(false)
    const [isBankDetailsOpen, setIsBankDetailsOpen] = useState<boolean>(false)

    const { triggerSendOnboarding } = useSendOnboarding()
    const { updateAgentDetail } = useUpdateAgent()
    const { agentLoggedInData } = useAgentManagerStore()

    const pageSize = '20'

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const getChipBackground = (score: number) => {
        let bg = ''

        if (score <= 30) {
            bg = theme.palette.error.main
        } else if (score > 30 && score <= 60) {
            bg = '#846C17'
        } else if (score > 60) {
            bg = theme.palette.common.greenWarm ?? ''
        }

        return bg
    }

    const handleCurrentHiringActiveChip = (chipValue: string) => {
        // setPageIndex('0')
        updateURLParams('page', '0')
        updateURLParams('category', chipValue)
    }

    const handleHiringUserDrawer = () => {
        setHiringUserDrawerOpen(!hiringUserDrawerOpen)
        setIsKycDetailsOpen(false)
        setIsBankDetailsOpen(false)
    }

    const handleisKycDetailsOpen = () => {
        setIsKycDetailsOpen(!isKycDetailsOpen)
    }

    const handleIsBankDetailsOpen = () => {
        setIsBankDetailsOpen(!isBankDetailsOpen)
    }

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        updateURLParams('tab', newValue === '1' ? 'active' : 'disqualified')
        setTabValue(newValue)
    }

    const TabsData = [
        {
            name: 'New Lead',
            id: 'NEW',
        },
        {
            name: 'Onboarding Started',
            id: 'ONBD',
        },
        {
            name: 'Documentation Pending',
            id: 'DP',
        },
        {
            name: 'Approval Pending',
            id: 'APED',
        },
    ]

    const agentTableColumns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
            minWidth: 180,
            valueGetter: (params) =>
                `${params.row.firstName} ${params.row.lastName}`,
        },
        {
            field: 'stageName',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    sx={{
                        background:
                            chipStatusColors[
                                params.value as keyof StatusColors
                            ] || null,
                    }}
                />
            ),
        },
        {
            field: 'roleName',
            headerName: 'Role',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'confidenceScore',
            headerName: 'Confidence Score',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
            renderCell: (params) =>
                params?.value === '0' ? (
                    '-'
                ) : (
                    <Chip
                        label={params.value}
                        sx={{
                            background: getChipBackground(params.value),
                        }}
                    />
                ),
        },
        {
            field: 'isMailSent',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
            align: 'right',
            renderCell: (params) =>
                params.row.stageName === 'New User' ? (
                    <Button
                        variant="text"
                        className="blue-text"
                        onClick={(event: { stopPropagation: () => void }) => {
                            event.stopPropagation()
                            triggerSendOnboarding(
                                'ONBD',
                                params.row.userId ?? ''
                            )
                            updateAgentDetail.mutate(
                                {
                                    userId: params.row.userId ?? '',
                                    loggedUserID: params.row.userId ?? '',
                                    stagecode: 'ONBD',
                                },
                                {
                                    onSuccess: () => {
                                        getAgentMasterData.refetch()
                                    },
                                }
                            )
                        }}
                    >
                        Send Form
                    </Button>
                ) : (
                    <NotificationsActiveOutlined
                        onClick={(event: { stopPropagation: () => void }) => {
                            event.stopPropagation()
                        }}
                        className="blue-text"
                    />
                ),
        },
    ]

    const sortedHiringAgentData = masterAgentData.filter(
        (employee) =>
            employee.firstName
                .toLowerCase()
                .includes(searchValue.toLowerCase()) ||
            employee.lastName.toLowerCase().includes(searchValue.toLowerCase())
    )

    const handleRowClick = (agentData: GridRowParams) => {
        setCurrentSelectedAgent(agentData.id.toString())
        handleHiringUserDrawer()
    }

    const updateURLParams = (key: string, value: string) => {
        searchParams.set(key, value)
        setSearchParams(searchParams)
    }

    // useEffect(() => {
    //     if (searchParams.get('tab') === 'active') {
    //         setTabValue('1')
    //     } else if (searchParams.get('tab') === 'disqualified') {
    //         setTabValue('2')
    //     }
    // }, [searchParams])

    // API Call

    const [agentRowsCount, setAgentRowsCount] = useState<Label[]>()

    const getAgentMasterData = useQuery(
        [
            'getAllUserMaster',
            searchParams.get('category'),
            searchParams.get('page'),
        ],
        (): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('getAllUserMaster'), {
                pageName: 'HIRING',
                stageCode: searchParams.get('category') ?? 'ALL',
                pageIndex: searchParams.get('page') ?? '0',
                pageSize,
                loggedUserID: agentLoggedInData?.userid ?? '',
            }),
        {
            onSuccess: (res) => {
                setMasterAgentData(
                    res.data.response.userData.map(
                        (row: { userId: string }) => ({
                            ...row,
                            id: row.userId,
                        })
                    )
                )
                setAgentRowsCount(res.data.response.rowsCount)
            },
        }
    )

    return {
        masterAgentData,
        setMasterAgentData,
        setAgentRowsCount,
        agentRowsCount,
        getAgentMasterData,

        tabValue,
        handleChange,
        // agentRowsCount,
        handleCurrentHiringActiveChip,
        // currentTab,
        TabsData,
        searchValue,
        handleSearchValue,
        // getAgentMasterData,
        sortedHiringAgentData,
        agentTableColumns,
        handleRowClick,
        // pageIndex,
        // setPageIndex,
        pageSize,
        hiringUserDrawerOpen,
        handleHiringUserDrawer,
        currentSelectedAgent,
        // fetchGetAgentMasterData,
        handleisKycDetailsOpen,
        isKycDetailsOpen,
        isBankDetailsOpen,
        handleIsBankDetailsOpen,
        updateURLParams,
    }
}

export const useRoleMasterData = () => {
    const [roleMasterData, setRoleMasterData] = useState<RoleMasterData[]>([])
    const { agentLoggedInData } = useAgentManagerStore()

    const getRoleMasterData = useQuery(
        ['getRoleMasterData'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getRoleMasterData', {
                    userid: agentLoggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setRoleMasterData(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: Boolean(agentLoggedInData?.userid),
        }
    )

    return { roleMasterData, getRoleMasterData }
}

interface ISaveAgentMasterData {
    firstName: string
    lastName: string
    mobileNumber: string
    emailId: string
    roleCode: string
    loggedUserID: string
}

export const useSaveUserData = () => {
    const { agentLoggedInData } = useAgentManagerStore()

    const saveUserDataForm = useForm({
        defaultValues: {
            name: '',
            phone: '',
            email: '',
            role: '',
            loggedUserID: agentLoggedInData?.userid,
        },
        resolver: yupResolver(onBoardAgentSchema),
    })
    const [submitSuccess, setSubmitSuccess] = useState<boolean>(false)

    const handleFormSubmit = saveUserDataForm.handleSubmit((data) => {
        useSaveAgentUserData.mutate({
            firstName: data.name?.split(' ')[0] ?? '',
            lastName: data.name?.split(' ')[1] ?? '',
            mobileNumber: data.phone,
            emailId: data.email,
            roleCode: data.role,
            loggedUserID: agentLoggedInData?.userid ?? '',
        })
    })

    const useSaveAgentUserData = useMutation(
        ['saveAgentUserMaster'],
        (values: ISaveAgentMasterData) =>
            authAxios.post(getApiUrl('saveAgentUserMaster'), values),
        {
            onSuccess: () => {
                setSubmitSuccess(true)
            },
            onError: () => {
                setSubmitSuccess(false)
            },
        }
    )

    return {
        saveUserDataForm,
        handleFormSubmit,
        submitSuccess,
        setSubmitSuccess,
        useSaveAgentUserData,
    }
}

interface Question {
    questionID: number
    questionDesc: string
    randomNumber: string
    answers: Answer[]
}

interface Answer {
    questansid: number
    answer: string
    questionid: number
    istrue: number
    addeddate: null | Date
}

interface IQuestionAnswerData {
    userId: string
    isRandom: string
}

export const useUserQuestionAnswers = (userId: string, isRandom: string) => {
    const [questionAnswerData, setQuestionAnswerData] = useState<Question[]>([])
    const getUserQuestionAnswers = useQuery(
        ['getUserQuestionWithAnswer', userId, isRandom],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getUserQuestionWithAnswer', {
                    userId,
                    isRandom,
                })
            ),
        {
            onSuccess: (res) => setQuestionAnswerData(res.data.response),
            onError: (err) => console.log(err),
            enabled: userId.length > 1,
        }
    )

    return {
        getUserQuestionAnswers,
        questionAnswerData,
    }
}
