import { FC, PropsWithChildren, useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FNAContext, IFNADataContext } from './context'

export const FNAProvider: FC<PropsWithChildren> = ({ children }) => {
    const { customerId } = useParams()
    const [FNAData, setFNAData] = useState<IFNADataContext['FNAData']>({
        monthlyIncome: 0,
        monthlySpend: 0,
        bankBalAndFD: 0,
        incomeStablity: '',
        annualIncome: 0,
        pendingLoanRep: 0,
        lifeCover: 0,
        healthCover: 0,
        criticalIllnessCover: 0,
        accidentalCover: 0,
        monthlyEMIs: 0,
        totSavingAndInvestments: 0,
        spendsOnNeeds: 0,
        spendsOnWants: 0,
        EMIPayment: 0,
        monthlyInsurancrPremium: 0,
        dateOfBirth: new Date('1999-07-02T00:00:00.000Z'),
        finDependents: 0,
        percentageOfEMIAgainstMonthlyIncome: 0,
        OwedStockLooses: 0,
        expectedInvestmentHorizon: 0,
        willToTakeHighRisk: 0,
        locOfMaxMoneyInPortfolio: 0,
    })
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
                    score: 12,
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
            FNAData,
            setFNAData,
            fnaIdMap,
        }),
        [FNAData, fnaCompletionPercentage, fnaIdMap, fnaScore, fnaScoreDetail]
    )
    return <FNAContext.Provider value={value}>{children}</FNAContext.Provider>
}
