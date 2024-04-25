import { yup } from '..'

interface switchResolverProps {
    isUnitSelected: boolean
    maxAmount: number
    minAmount: number
    maxUnits: number
    minUnits: number
    // amountMultiplier: number
    // unitsMultiplier: number
}
export const switchResolver = ({
    isUnitSelected,
    maxAmount,
    minAmount,
    maxUnits,
    minUnits,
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
                      //   .test(
                      //       'amount',
                      //       `Amount should be in multiple of ${amountMultiplier}`,
                      //       (value) =>
                      //           parseInt(
                      //               (value % amountMultiplier).toFixed(2),
                      //               2
                      //           ) === 0
                      //   )

                      .typeError('Required field'),
            units: !isUnitSelected
                ? yup.number()
                : yup
                      .number()
                      .required('Required field')
                      .min(minUnits)
                      .max(maxUnits)
                      //   .test(
                      //       'units',
                      //       `Units should be in multiple of ${unitsMultiplier}`,
                      //       (value) =>
                      //           parseInt(
                      //               (value % unitsMultiplier).toFixed(2),
                      //               2
                      //           ) === 0
                      //   )

                      .typeError('Required field'),
            allRedeem: yup.boolean().transform((value) => !!value),
        }
        // [['amount', 'units']]
    )

export type TSwitchSchema = yup.InferType<ReturnType<typeof switchResolver>>
