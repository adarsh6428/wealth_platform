import { AxiosResponse } from 'axios'
import { useQuery, useQueryClient } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { IArtifacts } from 'src/utilities'

interface IRequiredDocs {
    customerId?: string
    JourneyType: 'PF' | 'KYC'
}

export const useRequiredDocs = ({ customerId, JourneyType }: IRequiredDocs) => {
    const queryClient = useQueryClient()
    return useQuery(
        ['getRequiredDocuments', customerId, JourneyType],
        (): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('getRequiredDocuments'), {
                customerId,
                JourneyType,
            }),
        {
            enabled: !!customerId,
            initialData: () =>
                queryClient.getQueryData([
                    'getRequiredDocuments',
                    customerId,
                    JourneyType,
                ]),
            select: (data) =>
                data?.data?.response
                    ?.reduce((acc: IArtifacts[], current: IArtifacts) => {
                        const foundSubtypeObj = acc.find(
                            (obj) => obj.subtypevalue === current.subtypevalue
                        )
                        if (foundSubtypeObj) {
                            const result = acc.map((obj) => {
                                if (obj.subtypevalue === current.subtypevalue) {
                                    return {
                                        ...obj,
                                        type: [...obj.type, current.type],
                                    }
                                }
                                return obj
                            })
                            return result
                        }
                        return [...acc, { ...current, type: [current.type] }]
                    }, [])
                    ?.reduce(
                        (
                            acc: {
                                mandatory: IArtifacts[]
                                notMandatory: IArtifacts[]
                            },
                            curr: IArtifacts
                        ) => {
                            if (curr.ismandatory) {
                                return {
                                    ...acc,
                                    mandatory: [...acc.mandatory, curr],
                                }
                            }
                            return {
                                ...acc,
                                notMandatory: [...acc.notMandatory, curr],
                            }
                        },
                        { mandatory: [], notMandatory: [] }
                    ),
        }
    )
}
