import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers/authAgentManager'
import {
    HiringAgentData,
    RoleMasterData,
    onBoardAgentSchema,
} from 'src/utilities'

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
    const [masterAgentData, setMasterAgentData] = useState<HiringAgentData[]>(
        []
    )

    const [agentRowsCount, setAgentRowsCount] = useState<Label[]>()

    const getAgentMasterData = useMutation(
        ['getAllUserMaster'],
        (values: IAgentMasterValues): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('getAllUserMaster'), values),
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
            onError: (error: AxiosError) => {
                console.error(error)
            },
        }
    )

    return {
        masterAgentData,
        setMasterAgentData,
        setAgentRowsCount,
        agentRowsCount,
        getAgentMasterData,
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

export const useUserQuestionAnswers = () => {
    const [questionAnswerData, setQuestionAnswerData] = useState<Question[]>([])
    const [isRandom, setIsRandom] = useState<string>('0')
    const getUserQuestionAnswers = useMutation(
        ['getUserQuestionWithAnswer'],
        (values: IQuestionAnswerData): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getUserQuestionWithAnswer', {
                    userId: values.userId,
                    isRandom: values.isRandom,
                })
            ),
        {
            onSuccess: (res) => setQuestionAnswerData(res.data.response),
            onError: (err) => console.log(err),
        }
    )

    return {
        getUserQuestionAnswers,
        questionAnswerData,
        setIsRandom,
    }
}
