import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerContext } from 'src/providers'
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

export const useAgentHiringData = () => {
    const [hiringAgentDataAPI, setHiringAgentDataAPI] = useState<
        HiringAgentData[]
    >([])

    const [searchParams, setSearchParams] = useSearchParams()
    const [hiringRowsCount, setHiringRowsCount] = useState<Label[]>()

    const [stageCode, setStageCode] = useState<string>(
        searchParams.get('category') || 'ALL'
    )

    const [pageIndex, setPageIndex] = useState<number>(0)
    const [pageSize, setPageSize] = useState<number>(100)

    const getAgentHiringData = useQuery(
        ['getHiringAgentData', stageCode],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getHiringAgentData', {
                    stageCode,
                    pageIndex: pageIndex.toString(),
                    pageSize: pageSize.toString(),
                })
            ),
        {
            onSuccess: (res) => {
                setHiringAgentDataAPI(
                    res.data.response.userData.map(
                        (row: { userId: string }) => ({
                            ...row,
                            id: row.userId,
                        })
                    )
                )
                setHiringRowsCount(res.data.response.rowsCount)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
        }
    )

    return {
        stageCode,
        setStageCode,
        pageIndex,
        setPageIndex,
        pageSize,
        setPageSize,
        hiringAgentDataAPI,
        hiringRowsCount,
        getAgentHiringData,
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
    const { agentManagerDetailAPI } = useAgentManagerContext()

    const saveUserDataForm = useForm({
        defaultValues: {
            name: '',
            phone: '',
            email: '',
            role: '',
            loggedUserID: agentManagerDetailAPI?.userid,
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
            loggedUserID: agentManagerDetailAPI?.userid ?? '',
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
