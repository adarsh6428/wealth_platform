import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'

export type messageType = 'BOLDH1' | 'SUBTEXT' | 'NORMAL' | 'COLORG' | 'BOLDH3'
interface ITimeLineDetails {
    topic: string
    heading: Nullable<string>
    message: Nullable<string>
    messageType: Nullable<messageType>
    createdon: Nullable<string>
    uniqueID: string
}
export const useRhythmChart = ({ open }: { open: boolean }) => {
    const [timeLineDetails, setTimeLineDetails] = useState<ITimeLineDetails[]>()
    const { customerId } = useParams()
    const getRhythmChart = useQuery(
        ['getRhythmChart'],
        () =>
            authAxios.post(getApiUrl('getRhythmChartData'), {
                uniqueID: customerId ?? '',
                journeyType: 'CUSTOMER',
            }),
        {
            onSuccess: (res) => {
                const resData: ITimeLineDetails[] = res?.data.response
                setTimeLineDetails(resData)
            },
            enabled: !timeLineDetails?.length && open,
        }
    )
    return { timeLineDetails, getRhythmChart }
}
