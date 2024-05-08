import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IHoldingDetailsResp } from 'src/utilities'
import { HoldingsContext } from '..'

export const HoldingsProvider: FC<PropsWithChildren> = () => {
    const [holdingDetails, setHoldingDetails] = useState<IHoldingDetailsResp>()
    const { BSEStarClientCode, schemeCode, folioNumber, customerId } =
        useParams()

    const holdingBySchemeCodeAndFolioNo = useQuery(
        ['HoldingBySchemeCodeAndFolioNo'],
        () =>
            authAxios.post(getApiUrl('HoldingBySchemeCodeAndFolioNo'), {
                clientCode: BSEStarClientCode ?? '',
                schemeCode: schemeCode ?? '',
                folioNo: folioNumber ?? '',
            }),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IHoldingDetailsResp
                setHoldingDetails({
                    ...resData,
                    nav: Math.trunc(resData.nav * 100) / 100,
                })
            },
            onError: (error) => console.log(error),
            enabled: !!BSEStarClientCode && !!schemeCode && !!folioNumber,
        }
    )

    const nav = useMemo(
        () => Math.trunc((holdingDetails?.nav ?? 0) * 100) / 100, // To match value with backend
        [holdingDetails]
    )

    const value = useMemo(
        () => ({ holdingDetails, holdingBySchemeCodeAndFolioNo, nav }),
        [holdingBySchemeCodeAndFolioNo, holdingDetails, nav]
    )

    return (
        <HoldingsContext.Provider value={value}>
            <Outlet />
        </HoldingsContext.Provider>
    )
}
