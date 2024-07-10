import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useLifeInsuranceQuotationContext } from 'src/providers'

export const useGeneratedBIData = (
    quotationDetails?: Array<{ Key: string; Value: string }>
) => {
    const { generatedBI } = useLifeInsuranceQuotationContext()
    const { productId } = useParams()

    const {
        planData,
        ridersData,
        totalPremium,
        totalSumAssured,
        amountIncludingTaxes,
    } = useMemo(() => {
        const quotationData = (quotationDetails?.map(({ Key, Value }) => ({
            key: Key,
            value: Value,
        })) ??
            generatedBI?.quotationData ??
            []) as Array<{ key: string; value: string }>
        const quotationObj =
            quotationData?.reduce(
                (acc, data) => ({
                    ...acc,
                    [data.key]: data.value,
                }),
                {} as Record<string, string>
            ) ?? {}
        const riderIds = quotationData
            ?.filter(
                ({ key, value }) => key.startsWith('RD_FLAG_') && value === '1'
            )
            .map(({ key }) => key.replace('RD_FLAG_', ''))
        // replacing RD_FLAG_ with empty string to get the rider ids needed for the riders data
        const ridersData = riderIds?.map((id) => ({
            id,
            name: quotationObj[`RD_NAME_${id}`],
            modalPremium: Number(quotationObj[`RD_MODAL_PREM_${id}`]),
            sumAssured: Number(quotationObj[`RD_SA_${id}`]),
            policyTerm: Number(quotationObj[`RD_PT_${id}`]),
            premiumPaymentTerm: Number(quotationObj[`RD_PPT_${id}`]),
        }))
        const planData = {
            id: productId,
            name: quotationObj.ProductName,
            modalPremium: Number(quotationObj.ModalPremium),
            sumAssured: Number(quotationObj.SumAssured),
            policyTerm: Number(quotationObj.PolicyTerm),
            premiumPaymentTerm: Number(quotationObj.PremiumPaymentTerm),
        }
        const total = (ridersData ?? [])?.reduce(
            (acc, { modalPremium, sumAssured }) => ({
                totalPremium: acc.totalPremium + modalPremium,
                totalSumAssured: acc.totalSumAssured + sumAssured,
            }),
            {
                totalPremium: planData.modalPremium,
                totalSumAssured: planData.sumAssured,
            }
        )

        const amountIncludingTaxes = Number(
            quotationObj.InstallmentPremiumWithTax
        )
        return {
            planData,
            ridersData,
            totalPremium: total.totalPremium,
            totalSumAssured: total.totalSumAssured,
            amountIncludingTaxes,
        }
    }, [generatedBI?.quotationData, productId, quotationDetails])

    return {
        planData,
        ridersData,
        totalPremium,
        totalSumAssured,
        generatedBI,
        amountIncludingTaxes,
    }
}
