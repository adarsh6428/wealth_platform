import { yup } from '..'

export const investmentOptionsSIPSchema = yup.object().shape({
    amount: yup.number().required('Required field').typeError('Required field'),
    date: yup.string().required('Required field'),
    frequency: yup.string().required('Required field'),
    installments: yup
        .number()
        .required('Required field')
        .min(1)
        .typeError('Required field'),
    folio: yup.string().required('Required field'),
    mandate: yup.string().required('Required field'),
    goal: yup.string().required('Required field'),
    // dividendOption: yup.string().required('Required field'),
})

export const investmentOptionsLumpSumSchema = yup.object().shape({
    amount: yup.number().required('Required field').typeError('Required field'),
    folio: yup.string().required('Required field'),
    mandate: yup.string().required('Required field'),
    goal: yup.string().required('Required field'),
    // dividendOption: yup.string().required('Required field'),
})
export type TSipInvestmentSchema = yup.InferType<
    typeof investmentOptionsSIPSchema
>
export type TLumpSumInvestmentSchema = yup.InferType<
    typeof investmentOptionsLumpSumSchema
>
