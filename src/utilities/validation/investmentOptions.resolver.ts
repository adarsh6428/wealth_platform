import { FREQUENCIES_WITHOUT_DATE } from 'src/modules/mutualFunds'
import { getSipInstallment } from 'src/modules/mutualFunds/mutualfund.helpers'
import { IInvestmentOptionsDetails, yup } from '..'

export const getInvestOptionsSIPSchema = (
    minAmount: number,
    maxAmount: number,
    sips: IInvestmentOptionsDetails['sips']
) =>
    yup.object().shape({
        amount: yup
            .number()
            .min(minAmount, '')
            .when({
                is: () => !!maxAmount,
                then: (schema) => schema.max(maxAmount, ''),
                otherwise: (schema) => schema,
            })
            .test((value, { parent, createError }) => {
                const { frequency, date } = parent
                const sipMultiplier =
                    sips?.find(
                        (sip) =>
                            sip?.sipfrequency === frequency &&
                            (!date?.length || sip?.sipdates?.includes(date))
                    )?.sipmultiplieramount ?? 1

                if (Math.trunc((value ?? 0) % sipMultiplier) !== 0)
                    return createError({
                        path: 'amount',
                        message: `Amount should be multiple of ${sipMultiplier}`,
                    })
                return true
            })
            .required('Required field')
            .typeError('Required field'),
        date: yup
            .string()
            .nullable()
            .when(['frequency'], {
                is: (frequency: string) =>
                    FREQUENCIES_WITHOUT_DATE.includes(frequency?.toUpperCase()),
                then: (schema) => schema,
                otherwise: (schema) => schema.required('Required field'),
            }),
        frequency: yup.string().required('Required field'),
        installments: yup
            .number()
            .required('Required field')
            .min(1)
            .typeError('Required field')
            .when(['frequency', 'amount'], ([frequency, amount], schema) => {
                const { maximumInstallmentNo, minimumInstallmentNo } =
                    getSipInstallment({
                        sips,
                        amount,
                        frequency,
                    })
                return schema
                    .min(
                        minimumInstallmentNo,
                        `Minimum ${minimumInstallmentNo} installments required`
                    )
                    .max(
                        maximumInstallmentNo,
                        `Maximum ${maximumInstallmentNo} installments allowed`
                    )
            }),
        folio: yup.string().required('Required field'),
        mandate: yup.string().required('Required field'),
        goal: yup.string().required('Required field'),
        // dividendreinestmentflag: yup.string().required('Required field'),
    })

export const getInvestOptionsLumpSumSchema = (
    minAmount: number,
    maxAmount: number,
    lumpsums: IInvestmentOptionsDetails['lumpsums']
) =>
    yup.object().shape({
        amount: yup
            .number()
            .min(minAmount, '')
            .when({
                is: () => !!maxAmount,
                then: (schema) => schema.max(maxAmount, ''),
                otherwise: (schema) => schema,
            })
            .required('Required field')
            .test((value, { createError }) => {
                const lumpsumMultiplier =
                    lumpsums?.find(
                        (item) =>
                            // item.maximumpurchaseamount >= value &&
                            item.minimumpurchaseamount <= value
                    )?.purchaseamountmultiplier ?? 1

                if (Math.trunc(value % lumpsumMultiplier) !== 0)
                    return createError({
                        path: 'amount',
                        message: `Amount should be multiple of ${lumpsumMultiplier}`,
                    })
                return true
            })

            .typeError('Required field'),
        folio: yup.string().required('Required field'),
        mandate: yup.string().required('Required field'),
        goal: yup.string().required('Required field'),
        // dividendreinestmentflag: yup.string().required('Required field'),
    })

export type TSipInvestmentSchema = yup.InferType<
    ReturnType<typeof getInvestOptionsSIPSchema>
>
export type TLumpSumInvestmentSchema = yup.InferType<
    ReturnType<typeof getInvestOptionsLumpSumSchema>
>
