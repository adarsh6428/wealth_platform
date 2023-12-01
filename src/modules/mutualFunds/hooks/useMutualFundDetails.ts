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
    const riskometerAngle = useMemo(
        () =>
            Number(
                riskProfile?.toLowerCase() === 'very low risk'
                    ? 30
                    : riskProfile?.toLowerCase() === 'low to moderate risk'
                      ? 60
                      : riskProfile?.toLowerCase() === 'moderate risk'
                        ? 90
                        : riskProfile?.toLowerCase() === 'moderately high risk'
                          ? 150
                          : riskProfile?.toLowerCase() === 'very high risk'
                            ? 180
                            : 0
            ),
        [riskProfile]
    )
    const alphaValue = useMemo(
        () =>
            replaceZeroWithDash(
                Number(
                    selectedTechnicalDetailsTab === '1Y'
                        ? fundDetails?.alpha1yr
                        : selectedTechnicalDetailsTab === '3Y'
                          ? fundDetails?.alpha3yr
                          : selectedTechnicalDetailsTab === '5Y'
                            ? fundDetails?.alpha5yr
                            : selectedTechnicalDetailsTab === '10Y'
                              ? fundDetails?.alpha10yr
                              : selectedTechnicalDetailsTab === '15Y'
                                ? fundDetails?.alpha15yr
                                : selectedTechnicalDetailsTab === '20Y'
                                  ? fundDetails?.alpha20yr
                                  : 0
                )
            ),
        [
            fundDetails?.alpha10yr,
            fundDetails?.alpha15yr,
            fundDetails?.alpha1yr,
            fundDetails?.alpha20yr,
            fundDetails?.alpha3yr,
            fundDetails?.alpha5yr,
            selectedTechnicalDetailsTab,
        ]
    )
    const betaValue = useMemo(
        () =>
            replaceZeroWithDash(
                Number(
                    selectedTechnicalDetailsTab === '1Y'
                        ? fundDetails?.beta1yr
                        : selectedTechnicalDetailsTab === '3Y'
                          ? fundDetails?.beta3yr
                          : selectedTechnicalDetailsTab === '5Y'
                            ? fundDetails?.beta5yr
                            : selectedTechnicalDetailsTab === '10Y'
                              ? fundDetails?.beta10yr
                              : selectedTechnicalDetailsTab === '15Y'
                                ? fundDetails?.beta15yr
                                : selectedTechnicalDetailsTab === '20Y'
                                  ? fundDetails?.beta20yr
                                  : 0
                )
            ),
        [
            fundDetails?.beta10yr,
            fundDetails?.beta15yr,
            fundDetails?.beta1yr,
            fundDetails?.beta20yr,
            fundDetails?.beta3yr,
            fundDetails?.beta5yr,
            selectedTechnicalDetailsTab,
        ]
    )
    const trackingErrorValue = useMemo(
        () =>
            replaceZeroWithDash(
                Number(
                    selectedTechnicalDetailsTab === '1Y'
                        ? fundDetails?.trackingerror10yr
                        : selectedTechnicalDetailsTab === '3Y'
                          ? fundDetails?.trackingerror3yr
                          : selectedTechnicalDetailsTab === '5Y'
                            ? fundDetails?.trackingerror5yr
                            : selectedTechnicalDetailsTab === '10Y'
                              ? fundDetails?.trackingerror10yr
                              : selectedTechnicalDetailsTab === '15Y'
                                ? fundDetails?.trackingerror15yr
                                : selectedTechnicalDetailsTab === '20Y'
                                  ? fundDetails?.trackingerror20yr
                                  : 0
                )
            ),
        [
            fundDetails?.trackingerror10yr,
            fundDetails?.trackingerror15yr,
            fundDetails?.trackingerror20yr,
            fundDetails?.trackingerror3yr,
            fundDetails?.trackingerror5yr,
            selectedTechnicalDetailsTab,
        ]
    )
    const treynorRatioValue = useMemo(
        () =>
            replaceZeroWithDash(
                Number(
                    selectedTechnicalDetailsTab === '1Y'
                        ? fundDetails?.treynorratio1yr
                        : selectedTechnicalDetailsTab === '3Y'
                          ? fundDetails?.treynorratio3yr
                          : selectedTechnicalDetailsTab === '5Y'
                            ? fundDetails?.treynorratio5yr
                            : selectedTechnicalDetailsTab === '10Y'
                              ? fundDetails?.treynorratio10yr
                              : selectedTechnicalDetailsTab === '15Y'
                                ? fundDetails?.treynorratio15yr
                                : selectedTechnicalDetailsTab === '20Y'
                                  ? fundDetails?.treynorratio20yr
                                  : 0
                )
            ),
        [
            fundDetails?.treynorratio10yr,
            fundDetails?.treynorratio15yr,
            fundDetails?.treynorratio1yr,
            fundDetails?.treynorratio20yr,
            fundDetails?.treynorratio3yr,
            fundDetails?.treynorratio5yr,
            selectedTechnicalDetailsTab,
        ]
    )

    const sharpeRatioValue = useMemo(
        () =>
            replaceZeroWithDash(
                Number(
                    selectedTechnicalDetailsTab === '1Y'
                        ? fundDetails?.sharperatio1yr
                        : selectedTechnicalDetailsTab === '3Y'
                          ? fundDetails?.sharperatio3yr
                          : selectedTechnicalDetailsTab === '5Y'
                            ? fundDetails?.sharperatio5yr
                            : selectedTechnicalDetailsTab === '10Y'
                              ? fundDetails?.sharperatio10yr
                              : selectedTechnicalDetailsTab === '15Y'
                                ? fundDetails?.sharperatio15yr
                                : selectedTechnicalDetailsTab === '20Y'
                                  ? fundDetails?.sharperatio20yr
                                  : 0
                )
            ),
        [
            fundDetails?.sharperatio10yr,
            fundDetails?.sharperatio15yr,
            fundDetails?.sharperatio1yr,
            fundDetails?.sharperatio20yr,
            fundDetails?.sharperatio3yr,
            fundDetails?.sharperatio5yr,
            selectedTechnicalDetailsTab,
        ]
    )
    const standardDeviationValue = useMemo(
        () =>
            replaceZeroWithDash(
                Number(
                    selectedTechnicalDetailsTab === '1Y'
                        ? fundDetails?.stddev1yr
                        : selectedTechnicalDetailsTab === '3Y'
                          ? fundDetails?.stddev3yr
                          : selectedTechnicalDetailsTab === '5Y'
                            ? fundDetails?.stddev5yr
                            : selectedTechnicalDetailsTab === '10Y'
                              ? fundDetails?.stddev10yr
                              : selectedTechnicalDetailsTab === '15Y'
                                ? fundDetails?.stddev15yr
                                : selectedTechnicalDetailsTab === '20Y'
                                  ? fundDetails?.stddev20yr
                                  : 0
                )
            ),
        [
            fundDetails?.stddev10yr,
            fundDetails?.stddev15yr,
            fundDetails?.stddev1yr,
            fundDetails?.stddev20yr,
            fundDetails?.stddev3yr,
            fundDetails?.stddev5yr,
            selectedTechnicalDetailsTab,
        ]
    )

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

    const fundDetailsToDisplay: IFundDetailsToDisplay = useMemo(
        () =>
            selectedTechnicalDetailsTab === '1Y'
                ? {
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
                      minInvestmentLumpSum:
                          fundDetails?.minimumLumpsumInvestment,
                      minInvestmentSIP: fundDetails?.minimumSipInvestment,
                      exitLoad: 1,
                      expenseRatio,
                      riskometerAngle,
                      riskProfileText: riskProfile,
                  }
                : selectedTechnicalDetailsTab === '3Y'
                  ? {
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
                        minInvestmentLumpSum:
                            fundDetails?.minimumLumpsumInvestment,
                        minInvestmentSIP: fundDetails?.minimumSipInvestment,
                        exitLoad: 1.5,
                        expenseRatio,
                        riskometerAngle,
                        riskProfileText: riskProfile,
                    }
                  : selectedTechnicalDetailsTab === '5Y'
                    ? {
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
                          minInvestmentLumpSum:
                              fundDetails?.minimumLumpsumInvestment,
                          minInvestmentSIP: fundDetails?.minimumSipInvestment,
                          exitLoad: 2,
                          expenseRatio,
                          riskometerAngle,
                          riskProfileText: riskProfile,
                      }
                    : selectedTechnicalDetailsTab === '10Y'
                      ? {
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
                            minInvestmentLumpSum:
                                fundDetails?.minimumLumpsumInvestment,
                            minInvestmentSIP: fundDetails?.minimumSipInvestment,
                            exitLoad: 2.5,
                            expenseRatio,
                            riskometerAngle,
                            riskProfileText: riskProfile,
                        }
                      : selectedTechnicalDetailsTab === '15Y'
                        ? {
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
                              minInvestmentLumpSum:
                                  fundDetails?.minimumLumpsumInvestment,
                              minInvestmentSIP:
                                  fundDetails?.minimumSipInvestment,
                              exitLoad: 3,
                              expenseRatio,
                              riskometerAngle,
                              riskProfileText: riskProfile,
                          }
                        : selectedTechnicalDetailsTab === '20Y'
                          ? {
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
                                minInvestmentLumpSum:
                                    fundDetails?.minimumLumpsumInvestment,
                                minInvestmentSIP:
                                    fundDetails?.minimumSipInvestment,
                                exitLoad: 3.5,
                                expenseRatio,
                                riskometerAngle,
                                riskProfileText: riskProfile,
                            }
                          : {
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
                                minInvestmentLumpSum:
                                    fundDetails?.minimumLumpsumInvestment,
                                minInvestmentSIP:
                                    fundDetails?.minimumSipInvestment,
                                exitLoad: 0,
                                expenseRatio,
                                riskometerAngle,
                                riskProfileText: riskProfile,
                            },
        [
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
        ]
    )
    return { fundDetails, fundDetailsToDisplay }
}
