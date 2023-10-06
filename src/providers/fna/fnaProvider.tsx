import { FC, PropsWithChildren, useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FNAContext, IFNADataContext } from './context'

export const FNAProvider: FC<PropsWithChildren> = ({ children }) => {
    const { customerId } = useParams()

    const [fnaScoreDetail, setFnaScoreDetail] = useState<
        IFNADataContext['fnaScoreDetail']
    >([])
    const { fnaScore, fnaCompletionPercentage } = useMemo(() => {
        const fnaScore = fnaScoreDetail.reduce(
            (acc, curr) => acc + curr.score,
            0
        )
        const fnaCompletionPercentage = fnaScoreDetail.reduce(
            (acc, curr) => acc + (curr.score > 0 ? 20 : 0),
            0
        )

        return {
            fnaScore,
            fnaCompletionPercentage,
        }
    }, [fnaScoreDetail])

    useEffect(() => {
        const getFnaDetailForUser = () => {
            // call api here using customer id
            setFnaScoreDetail([
                {
                    fnaId: 'EF',
                    score: 0,
                },
                {
                    fnaId: 'LI',
                    score: 0,
                },
                {
                    fnaId: 'SH',
                    score: 0,
                },
                {
                    fnaId: 'DD',
                    score: 0,
                },
                {
                    fnaId: 'FA',
                    score: 0,
                },
            ])
        }
        getFnaDetailForUser()
    }, [])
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
        }),
        [fnaCompletionPercentage, fnaIdMap, fnaScore, fnaScoreDetail]
    )
    return <FNAContext.Provider value={value}>{children}</FNAContext.Provider>
}
