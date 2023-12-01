import { AxiosError } from 'axios'
import { FC, PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IClientFna } from 'src/utilities/types/userFna.types'
import { FnaSteps } from '.'
import { FNAContext, IFNADataContext } from './context'

export const FNAProvider: FC<PropsWithChildren> = () => {
    const { customerId } = useParams()
    const [clientFnaData, setClientFnaData] = useState<IClientFna>({
        customerId: customerId ?? '',
        fnaId: '',
        inputJson: '',
        outputJson: '',
        fNAScore: 0,
        custFNAScore: 0,
        custFNAComplPercent: 0,
    })
    console.log({ customerId })

    const [fnaScoreDetail, setFnaScoreDetail] = useState<
        IFNADataContext['fnaScoreDetail']
    >([])
    const { fnaScore, fnaCompletionPercentage } = useMemo(() => {
        const fnaScore = fnaScoreDetail.reduce(
            (acc, curr) => acc + curr.score,
            0
        )
        const fnaCompletionPercentage = fnaScoreDetail.reduce(
            (acc, curr) => acc + (curr.score ? 20 : 0),
            0
        )

        return {
            fnaScore,
            fnaCompletionPercentage,
        }
    }, [fnaScoreDetail])

    const updateScoreForStep = useCallback(
        (stepName: string, score: number) => {
            const fnaId = FnaSteps?.find((item) => item.key === stepName)?.id

            if (!fnaId) return
            setFnaScoreDetail(
                (prev) =>
                    prev?.map((item) => {
                        if (item.fnaId === fnaId) return { ...item, score }

                        return item
                    })
            )
        },
        []
    )
    const getClientFna = useQuery(
        ['getCustomerFNAs', customerId],
        ({ queryKey }) =>
            authAxios.get(
                getApiUrl('getCustomerFNAs', { customerId: queryKey[1] ?? '' })
            ),
        {
            enabled: !!customerId,
            onSuccess: (res) => {
                setFnaScoreDetail(res?.data.response.custFnaResponse)
            },
            onError: (error: AxiosError) => {
                console.log('Error from provider ')
                // updateErrorMessage(error.message),
            },
        }
    )

    const fnaIdMap = useMemo(
        () =>
            fnaScoreDetail.reduce(
                (acc, curr) => ({
                    ...acc,
                    [curr.fnaId]: { ...curr },
                }),
                {} as IFNADataContext['fnaIdMap']
            ),
        [fnaScoreDetail]
    )

    const value = useMemo(
        () => ({
            fnaScoreDetail,
            fnaScore,
            fnaCompletionPercentage,
            fnaIdMap,
            updateScoreForStep,
            getClientFna,
        }),
        [
            fnaCompletionPercentage,
            fnaIdMap,
            fnaScore,
            fnaScoreDetail,
            updateScoreForStep,
            getClientFna,
        ]
    )
    return (
        <FNAContext.Provider value={value}>
            <Outlet />
        </FNAContext.Provider>
    )
}
