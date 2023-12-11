import { AxiosResponse } from 'axios'
import { differenceInMonths, differenceInYears } from 'date-fns'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMutualFundsContext } from 'src/providers'
import { IFundInfo, IRiskProfile, Nullable } from 'src/utilities'
import { TGraphTabs, TTechnicalDetailsTabs } from '..'

interface IFundDetailsToDisplay {
    low: number | string
    high: number | string
    fundAge: number | string
    rating: number | string
    investmentTypes: string[]
    alpha: number | string
    beta: number | string
    trackingError: number | string
    treynorRatio: number | string
    sharpeRatio: number | string
    standardDeviation: number | string
    minInvestmentLumpSum?: number | string
    minInvestmentSIP?: number | string
    exitLoad: number | string
    expenseRatio: number | string
    riskometerAngle: number
    riskProfileText?: IRiskProfile
}
interface IFundDetailsProps {
    selectedTechnicalDetailsTab: TTechnicalDetailsTabs
    selectedGraphTab: TGraphTabs
}

const replaceZeroWithDash = (value: number) =>
    Number(value) !== 0 ? value : '-'
export const useMutualFundDetails = ({
    selectedTechnicalDetailsTab,
    selectedGraphTab,
}: IFundDetailsProps) => {
    const [fundDetails, setFundDetails] = useState<Nullable<IFundInfo>>()

    const { fundId } = useParams()
    const { funds } = useMutualFundsContext()

    const getMutualFundDetails = useQuery(
        ['getMutualFundDetails'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getMutualFundDetails', { fundId: fundId ?? '' })
            ),

        {
            onSuccess: (res) => {
                setFundDetails(res?.data.response)
            },
            onError: (error) => console.log(error),
            enabled: !fundDetails && !!fundId,
        }
    )

    const expenseRatio = replaceZeroWithDash(
        Number(fundDetails?.netExpenseRatio ?? 0)
    )
    const months =
        differenceInMonths(
            new Date(),
            new Date(fundDetails?.inceptionDate as string)
        ) % 12

    const fundAge = `${differenceInYears(
        new Date(),
        new Date(fundDetails?.inceptionDate as string)
    )}y ${months}m`

    const riskProfile = funds?.find((fund) => fund.mStarID === fundId)
        ?.indianRiskLevel
    const riskometerAngle = useMemo(() => {
        switch (riskProfile?.toLowerCase()) {
            case 'very low risk':
                return 30

            case 'low to moderate risk':
                return 60

            case 'moderate risk':
                return 90

            case 'moderately high risk':
                return 150

            case 'very high risk':
                return 180

            default:
                return 0
        }
    }, [riskProfile])
    const alphaValue = useMemo(() => {
        switch (selectedTechnicalDetailsTab) {
            case '1Y':
                return replaceZeroWithDash(Number(fundDetails?.alpha1yr ?? 0))

            case '3Y':
                return replaceZeroWithDash(Number(fundDetails?.alpha3yr ?? 0))

            case '5Y':
                return replaceZeroWithDash(Number(fundDetails?.alpha5yr ?? 0))

            case '10Y':
                return replaceZeroWithDash(Number(fundDetails?.alpha10yr ?? 0))

            case '15Y':
                return replaceZeroWithDash(Number(fundDetails?.alpha15yr ?? 0))

            case '20Y':
                return replaceZeroWithDash(Number(fundDetails?.alpha20yr ?? 0))

            default:
                return replaceZeroWithDash(0)
        }
    }, [
        fundDetails?.alpha10yr,
        fundDetails?.alpha15yr,
        fundDetails?.alpha1yr,
        fundDetails?.alpha20yr,
        fundDetails?.alpha3yr,
        fundDetails?.alpha5yr,
        selectedTechnicalDetailsTab,
    ])
    const betaValue = useMemo(() => {
        switch (selectedTechnicalDetailsTab) {
            case '1Y':
                return replaceZeroWithDash(Number(fundDetails?.beta1yr ?? 0))

            case '3Y':
                return replaceZeroWithDash(Number(fundDetails?.beta3yr ?? 0))

            case '5Y':
                return replaceZeroWithDash(Number(fundDetails?.beta5yr ?? 0))

            case '10Y':
                return replaceZeroWithDash(Number(fundDetails?.beta10yr ?? 0))

            case '15Y':
                return replaceZeroWithDash(Number(fundDetails?.beta15yr ?? 0))

            case '20Y':
                return replaceZeroWithDash(Number(fundDetails?.beta20yr ?? 0))

            default:
                return replaceZeroWithDash(0)
        }
    }, [
        fundDetails?.beta10yr,
        fundDetails?.beta15yr,
        fundDetails?.beta1yr,
        fundDetails?.beta20yr,
        fundDetails?.beta3yr,
        fundDetails?.beta5yr,
        selectedTechnicalDetailsTab,
    ])

    const trackingErrorValue = useMemo(() => {
        switch (selectedTechnicalDetailsTab) {
            case '1Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.trackingerror1yr ?? 0)
                )

            case '3Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.trackingerror3yr ?? 0)
                )

            case '5Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.trackingerror5yr ?? 0)
                )

            case '10Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.trackingerror10yr ?? 0)
                )

            case '15Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.trackingerror15yr ?? 0)
                )

            case '20Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.trackingerror20yr ?? 0)
                )

            default:
                return replaceZeroWithDash(0)
        }
    }, [
        fundDetails?.trackingerror10yr,
        fundDetails?.trackingerror15yr,
        fundDetails?.trackingerror1yr,
        fundDetails?.trackingerror20yr,
        fundDetails?.trackingerror3yr,
        fundDetails?.trackingerror5yr,
        selectedTechnicalDetailsTab,
    ])

    const treynorRatioValue = useMemo(() => {
        switch (selectedTechnicalDetailsTab) {
            case '1Y':
                return replaceZeroWithDash(Number(fundDetails?.treynorratio1yr))

            case '3Y':
                return replaceZeroWithDash(Number(fundDetails?.treynorratio3yr))

            case '5Y':
                return replaceZeroWithDash(Number(fundDetails?.treynorratio5yr))

            case '10Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.treynorratio10yr)
                )

            case '15Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.treynorratio15yr)
                )

            case '20Y':
                return replaceZeroWithDash(
                    Number(fundDetails?.treynorratio20yr)
                )

            default:
                return replaceZeroWithDash(0)
        }
    }, [
        fundDetails?.treynorratio10yr,
        fundDetails?.treynorratio15yr,
        fundDetails?.treynorratio1yr,
        fundDetails?.treynorratio20yr,
        fundDetails?.treynorratio3yr,
        fundDetails?.treynorratio5yr,
        selectedTechnicalDetailsTab,
    ])

    const sharpeRatioValue = useMemo(() => {
        switch (selectedTechnicalDetailsTab) {
            case '1Y':
                return replaceZeroWithDash(Number(fundDetails?.sharperatio1yr))

            case '3Y':
                return replaceZeroWithDash(Number(fundDetails?.sharperatio3yr))

            case '5Y':
                return replaceZeroWithDash(Number(fundDetails?.sharperatio5yr))

            case '10Y':
                return replaceZeroWithDash(Number(fundDetails?.sharperatio10yr))

            case '15Y':
                return replaceZeroWithDash(Number(fundDetails?.sharperatio15yr))

            case '20Y':
                return replaceZeroWithDash(Number(fundDetails?.sharperatio20yr))

            default:
                return replaceZeroWithDash(0)
        }
    }, [
        fundDetails?.sharperatio10yr,
        fundDetails?.sharperatio15yr,
        fundDetails?.sharperatio1yr,
        fundDetails?.sharperatio20yr,
        fundDetails?.sharperatio3yr,
        fundDetails?.sharperatio5yr,
        selectedTechnicalDetailsTab,
    ])
    const standardDeviationValue = useMemo(() => {
        switch (selectedTechnicalDetailsTab) {
            case '1Y':
                return replaceZeroWithDash(Number(fundDetails?.stddev1yr))

            case '3Y':
                return replaceZeroWithDash(Number(fundDetails?.stddev3yr))

            case '5Y':
                return replaceZeroWithDash(Number(fundDetails?.stddev5yr))

            case '10Y':
                return replaceZeroWithDash(Number(fundDetails?.stddev10yr))

            case '15Y':
                return replaceZeroWithDash(Number(fundDetails?.stddev15yr))

            case '20Y':
                return replaceZeroWithDash(Number(fundDetails?.stddev20yr))

            default:
                return replaceZeroWithDash(0)
        }
    }, [
        fundDetails?.stddev10yr,
        fundDetails?.stddev15yr,
        fundDetails?.stddev1yr,
        fundDetails?.stddev20yr,
        fundDetails?.stddev3yr,
        fundDetails?.stddev5yr,
        selectedTechnicalDetailsTab,
    ])

    const rating = replaceZeroWithDash(Number(fundDetails?.ratingOverall || 0))
    const low52Week = replaceZeroWithDash(Number(fundDetails?.nAV52wkLow))
    const high52Week = replaceZeroWithDash(Number(fundDetails?.nAV52wkHigh))
    const investmentTypes = useMemo(
        () => ['One Time', fundDetails?.sIPAvailability ? 'SIP' : ''],
        [fundDetails?.sIPAvailability]
    )

    // const graphValues = useMemo(() =>
    // selectedGraphTab === '1M'
    // ?
    // ,[selectedGraphTab])

    const fundDetailsToDisplay: IFundDetailsToDisplay = useMemo(() => {
        switch (selectedTechnicalDetailsTab) {
            case '1Y':
                return {
                    low: low52Week,
                    high: high52Week,
                    fundAge,
                    rating,
                    investmentTypes,
                    alpha: alphaValue,
                    beta: betaValue,
                    trackingError: trackingErrorValue,
                    treynorRatio: treynorRatioValue,
                    sharpeRatio: sharpeRatioValue,
                    standardDeviation: standardDeviationValue,
                    minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                    minInvestmentSIP: fundDetails?.minimumSipInvestment,
                    exitLoad: 1,
                    expenseRatio,
                    riskometerAngle,
                    riskProfileText: riskProfile,
                }

            case '3Y':
                return {
                    low: low52Week,
                    high: high52Week,
                    fundAge,
                    rating,
                    investmentTypes,
                    alpha: alphaValue,
                    beta: betaValue,
                    trackingError: trackingErrorValue,
                    treynorRatio: treynorRatioValue,
                    sharpeRatio: sharpeRatioValue,
                    standardDeviation: standardDeviationValue,
                    minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                    minInvestmentSIP: fundDetails?.minimumSipInvestment,
                    exitLoad: 1.5,
                    expenseRatio,
                    riskometerAngle,
                    riskProfileText: riskProfile,
                }

            case '5Y':
                return {
                    low: low52Week,
                    high: high52Week,
                    fundAge,
                    rating,
                    investmentTypes,
                    alpha: alphaValue,
                    beta: betaValue,
                    trackingError: trackingErrorValue,
                    treynorRatio: treynorRatioValue,
                    sharpeRatio: sharpeRatioValue,
                    standardDeviation: standardDeviationValue,
                    minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                    minInvestmentSIP: fundDetails?.minimumSipInvestment,
                    exitLoad: 2,
                    expenseRatio,
                    riskometerAngle,
                    riskProfileText: riskProfile,
                }

            case '10Y':
                return {
                    low: low52Week,
                    high: high52Week,
                    fundAge,
                    rating,
                    investmentTypes,
                    alpha: alphaValue,
                    beta: betaValue,
                    trackingError: trackingErrorValue,
                    treynorRatio: treynorRatioValue,
                    sharpeRatio: sharpeRatioValue,
                    standardDeviation: standardDeviationValue,
                    minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                    minInvestmentSIP: fundDetails?.minimumSipInvestment,
                    exitLoad: 2.5,
                    expenseRatio,
                    riskometerAngle,
                    riskProfileText: riskProfile,
                }

            case '15Y':
                return {
                    low: low52Week,
                    high: high52Week,
                    fundAge,
                    rating,
                    investmentTypes,
                    alpha: alphaValue,
                    beta: betaValue,
                    trackingError: trackingErrorValue,
                    treynorRatio: treynorRatioValue,
                    sharpeRatio: sharpeRatioValue,
                    standardDeviation: standardDeviationValue,
                    minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                    minInvestmentSIP: fundDetails?.minimumSipInvestment,
                    exitLoad: 3,
                    expenseRatio,
                    riskometerAngle,
                    riskProfileText: riskProfile,
                }

            case '20Y':
                return {
                    low: low52Week,
                    high: high52Week,
                    fundAge,
                    rating,
                    investmentTypes,
                    alpha: alphaValue,
                    beta: betaValue,
                    trackingError: trackingErrorValue,
                    treynorRatio: treynorRatioValue,
                    sharpeRatio: sharpeRatioValue,
                    standardDeviation: standardDeviationValue,
                    minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                    minInvestmentSIP: fundDetails?.minimumSipInvestment,
                    exitLoad: 3.5,
                    expenseRatio,
                    riskometerAngle,
                    riskProfileText: riskProfile,
                }

            default:
                return {
                    low: low52Week,
                    high: high52Week,
                    fundAge,
                    rating,
                    investmentTypes,
                    alpha: alphaValue,
                    beta: betaValue,
                    trackingError: trackingErrorValue,
                    treynorRatio: treynorRatioValue,
                    sharpeRatio: sharpeRatioValue,
                    standardDeviation: standardDeviationValue,
                    minInvestmentLumpSum: fundDetails?.minimumLumpsumInvestment,
                    minInvestmentSIP: fundDetails?.minimumSipInvestment,
                    exitLoad: 0,
                    expenseRatio,
                    riskometerAngle,
                    riskProfileText: riskProfile,
                }
        }
    }, [
        alphaValue,
        betaValue,
        expenseRatio,
        fundAge,
        fundDetails?.minimumLumpsumInvestment,
        fundDetails?.minimumSipInvestment,
        high52Week,
        investmentTypes,
        low52Week,
        rating,
        riskProfile,
        riskometerAngle,
        selectedTechnicalDetailsTab,
        sharpeRatioValue,
        standardDeviationValue,
        trackingErrorValue,
        treynorRatioValue,
    ])
    return { fundDetails, fundDetailsToDisplay }
}
