import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'
import { TGraphTabs } from '..'

interface INavGraphData {
    nav: number
    date: string
}
export const useFundGraph = (selectedGraphTab: TGraphTabs) => {
    const [navGraphPoints, setNavGraphPoints] =
        useState<Nullable<INavGraphData[]>>()
    const { fundId } = useParams()

    const getNavGraphValues = useQuery(
        ['getNavGraphValues'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getNavGraphValues', { fundId: fundId ?? '' })
            ),
        {
            onSuccess: (res) => setNavGraphPoints(res?.data.response),
            onError: (error) => console.log(error),
            enabled: !navGraphPoints && !!fundId,
        }
    )

    const todayDateIndex = useMemo(() => {
        const currDate = format(new Date(), 'yyyy-MM-dd')
        return (
            navGraphPoints?.findIndex((value) => value.date === currDate) ?? 0
        )
    }, [navGraphPoints])

    const rangeValue = useMemo(() => {
        switch (selectedGraphTab) {
            case '1M':
                return 30
            case '6M':
                return 183
            case '1Y':
                return 365
            case '3Y':
                return 1095
            case '5Y':
                return 1825
            case 'MAX':
                return todayDateIndex
            default:
                return 0
        }
    }, [selectedGraphTab, todayDateIndex])

    const { dates, dataPoints } = useMemo(() => {
        const slicedArray = navGraphPoints?.slice(
            todayDateIndex - rangeValue,
            todayDateIndex
        )
        const dataPoints = slicedArray?.map((value) => value.nav)
        const dates = slicedArray?.map((value) => value.date)
        return { dates, dataPoints }
    }, [navGraphPoints, rangeValue, todayDateIndex])

    return { navGraphPoints, dates, dataPoints }
}
