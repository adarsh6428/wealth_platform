import {
    FREQUENCIES_WITHOUT_DATE,
    getSWPInstallment,
} from 'src/modules/mutualFunds'
import { ISWPData } from 'src/modules/mutualFunds/FundOperations/type'
import { yup } from '..'

interface switchResolverProps {
    isUnitSelected: boolean
    maxAmount: number
    minAmount: number
    maxUnits: number
    minUnits: number
    swps: ISWPData[]
    // amountMultiplier: number
    // unitsMultiplier: number
}
export const systematicWithdrawalResolver = ({
    isUnitSelected,
    maxAmount,
    minAmount,
    maxUnits,
    minUnits,
    swps,
    // amountMultiplier,
    // unitsMultiplier,
}: switchResolverProps) =>
    yup.object().shape(
        {
            amount: isUnitSelected
                ? yup.number()
                : yup
                      .number()
                      .required('Required field')
                      .min(minAmount)
                      .max(
                          maxAmount,
                          `Amount must be less than or equal to ${maxAmount.toFixed(2)}`
                      )
                      .test((value, { parent, createError }) => {
                          const { frequency, date } = parent
                          const multiplier =
                              swps?.find(
                                  (item) =>
                                      item?.aswpFrequency === frequency &&
                                      (!date?.length ||
                                          item?.aswpDates?.includes(date))
                              )?.aswpMultiplierAmount ?? 1

                          if (Math.trunc((value ?? 0) % multiplier) !== 0)
                              return createError({
                                  path: 'amount',
                                  message: `Amount should be multiple of ${multiplier}`,
                              })
                          return true
                      })
                      .typeError('Required field'),
            units: !isUnitSelected
                ? yup.number()
                : yup
                      .number()
                      .required('Required field')
                      .min(minUnits)
                      .max(maxUnits)
                      .test((value, { parent, createError }) => {
                          const { frequency, date } = parent
                          const multiplier =
                              swps?.find(
                                  (item) =>
                                      item?.aswpFrequency === frequency &&
                                      (!date?.length ||
                                          item?.aswpDates?.includes(date))
                              )?.aswpMultiplierUnits ?? 1

                          if (Math.trunc((value ?? 0) % multiplier) !== 0)
                              return createError({
                                  path: 'units',
                                  message: `Unit should be multiple of ${multiplier}`,
                              })
                          return true
                      })

                      .typeError('Required field'),
            // allRedeem: yup.boolean().transform((value) => !!value),
            date: yup
                .number()
                .typeError('Required field')
                .when(['frequency'], {
                    is: (frequency: string) =>
                        FREQUENCIES_WITHOUT_DATE.includes(
                            frequency?.toUpperCase()
                        ),
                    then: (schema) => schema,
                    otherwise: (schema) => schema.required('Required field'),
                }),
            bankAccount: yup
                .number()
                .typeError('Required field')
                .required('Required field')
                .transform((value) =>
                    value === 'supersecretdefaultvalue' ? null : value
                ),
            frequency: yup.string().required('Required field'),
            installments: yup
                .number()
                .required('Required field')
                .min(1)
                .typeError('Required field')
                .when(
                    ['frequency', 'amount'],
                    ([frequency, amount], schema) => {
                        const { maximumInstallmentNo, minimumInstallmentNo } =
                            getSWPInstallment({
                                swps,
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
                    }
                ),
        }
        // [['amount', 'units']]
    )

export type TSystematicWithdrawalSchema = yup.InferType<
    ReturnType<typeof systematicWithdrawalResolver>
>
