import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import {
    HiringAgentData,
    RoleMasterData,
    onBoardAgentSchema,
} from 'src/utilities'

export const useAgentHiringData = () => {
    const [hiringAgentDataAPI, setHiringAgentDataAPI] = useState<
        HiringAgentData[]
    >([])
    const [stageCode, setStageCode] = useState<string>('ALL')
    const [pageIndex, setPageIndex] = useState<number>(0)
    const [pageSize, setPageSize] = useState<number>(10)

    const getAgentHiringData = useQuery(
        ['getHiringAgentData'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getHiringAgentData', {
                    stageCode: 'ALL',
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
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
        }
    )

    return {
        hiringAgentDataAPI,
        getAgentHiringData,
    }
}

export const useRoleMasterData = () => {
    const [roleType, setRoleType] = useState<string>('HIER')
    const [roleMasterData, setRoleMasterData] = useState<RoleMasterData[]>([])

    const getRoleMasterData = useQuery(
        ['getRoleMasterData'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getRoleMasterData', {
                    roleType,
                })
            ),
        {
            onSuccess: (res) => {
                setRoleMasterData(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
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
}

export const useSaveUserData = () => {
    const saveUserDataForm = useForm({
        defaultValues: {
            name: '',
            phone: '',
            email: '',
            role: '',
        },
        resolver: yupResolver(onBoardAgentSchema),
    })
    const [submitSuccess, setSubmitSuccess] = useState<boolean>(false)

    const handleFormSubmit = saveUserDataForm.handleSubmit((data) => {
        console.log(data)
        useSaveAgentUserData.mutate({
            firstName: saveUserDataForm.getValues().name?.split(' ')[0] ?? '',
            lastName: saveUserDataForm.getValues().name?.split(' ')[1] ?? '',
            mobileNumber: saveUserDataForm.getValues().phone,
            emailId: saveUserDataForm.getValues().email,
            roleCode: saveUserDataForm.getValues().role,
        })
    })

    const useSaveAgentUserData = useMutation(
        ['saveAgentUserMaster'],
        (values: ISaveAgentMasterData) =>
            authAxios.post(getApiUrl('saveAgentUserMaster'), values),
        {
            onSuccess: (data) => {
                setSubmitSuccess(true)
            },
            onError: (error: AxiosError) => {
                setSubmitSuccess(false)
            },
        }
    )

    return {
        saveUserDataForm,
        handleFormSubmit,
        submitSuccess,
    }
}
