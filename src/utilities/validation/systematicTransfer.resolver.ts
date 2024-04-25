import {
    FREQUENCIES_WITHOUT_DATE,
    getSTPInstallment,
} from 'src/modules/mutualFunds'
import { ISTPData } from 'src/modules/mutualFunds/FundOperations/type'
import { yup } from '..'

interface switchResolverProps {
    isUnitSelected: boolean
    maxAmount: number
    minAmount: number
    maxUnits: number
    minUnits: number
    stps: ISTPData[]
    // amountMultiplier: number
    // unitsMultiplier: number
}
export const systematicTransferResolver = ({
    isUnitSelected,
    maxAmount,
    minAmount,
    maxUnits,
    minUnits,
    stps,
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
                              stps?.find(
                                  (item) =>
                                      item?.astpFrequency === frequency &&
                                      (!date?.length ||
                                          item?.astpDates?.includes(date))
                              )?.astpOutMultiplierAmount ?? 1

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
                              stps?.find(
                                  (item) =>
                                      item?.astpFrequency === frequency &&
                                      (!date?.length ||
                                          item?.astpDates?.includes(date))
                              )?.astpMultiplierUnits ?? 1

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
                .nullable()
                .typeError('Required field')
                .when(['frequency'], {
                    is: (frequency: string) =>
                        FREQUENCIES_WITHOUT_DATE.includes(
                            frequency?.toUpperCase()
                        ),
                    then: (schema) => schema,
                    otherwise: (schema) => schema.required('Required field'),
                }),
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
                            getSTPInstallment({
                                stps,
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

export type TSystematicTransferSchema = yup.InferType<
    ReturnType<typeof systematicTransferResolver>
>
