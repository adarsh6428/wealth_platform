import { yup } from '..'

interface RedeemMFResolverProps {
    isUnitSelected: boolean
    maxAmount: number
    minAmount: number
    maxUnits: number
    minUnits: number
    amountMultiplier: number
    unitsMultiplier: number
}
export const redeemMFResolver = ({
    isUnitSelected,
    maxAmount,
    minAmount,
    maxUnits,
    minUnits,
    amountMultiplier,
    unitsMultiplier,
}: RedeemMFResolverProps) => {
    const mandateRegistrationSchema = yup.object().shape(
        {
            amount: isUnitSelected
                ? yup.number()
                : yup
                      .number()
                      .required('Required field')
                      .min(minAmount)
                      .max(
                          maxAmount,
                          `Amount cannot be more than ${maxAmount.toFixed(2)}`
                      )
                      .test(
                          'amount',
                          `Amount should be in multiple of ${amountMultiplier}`,
                          (value) =>
                              parseInt(
                                  (value % amountMultiplier).toFixed(2),
                                  2
                              ) === 0
                      )
                      // .when('units', ([units], schema) => {
                      //     console.log({ units, nav, schema, at: Number(units) * nav })
                      //     if (units) {
                      //         return schema.transform(() => Number(units) * nav)
                      //     }
                      //     return schema
                      // })
                      .typeError('Required field'),
            units: !isUnitSelected
                ? yup.number()
                : yup
                      .number()
                      .required('Required field')
                      .min(minUnits)
                      .max(maxUnits)
                      .test(
                          'units',
                          `Units should be in multiple of ${unitsMultiplier}`,
                          (value) =>
                              parseInt(
                                  (value % unitsMultiplier).toFixed(2),
                                  2
                              ) === 0
                      )
                      // .when('amount', ([amount], schema) => {
                      //     if (amount) {
                      //         return schema.transform(() =>
                      //             Number(Number(amount) / nav)
                      //         )
                      //     }
                      //     return schema
                      // }),
                      .typeError('Required field'),
            allRedeem: yup.boolean().transform((value) => !!value),
            bankAccount: yup
                .number()
                .typeError('Required field')
                .required('Required field')
                .transform((value) =>
                    value === 'supersecretdefaultvalue' ? null : value
                ),
        }
        // [['amount', 'units']]
    )

    return mandateRegistrationSchema
}

export type TRedeemMFSchema = yup.InferType<ReturnType<typeof redeemMFResolver>>
