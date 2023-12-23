import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { HiringAgentData, RoleMasterData } from 'src/utilities'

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
