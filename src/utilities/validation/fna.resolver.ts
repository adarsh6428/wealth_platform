import { yup } from '..'

export const fnaFormResolverV2 = yup.object().shape({
    lifeStage: yup.number().required('This field is Required'),
    dependents: yup.number().required('This field is Required'),
    monthlyBills: yup.number().required('This field is Required'),
    monthlyRent: yup.number().required('This field is Required'),
    investmentPerMonth: yup.number().required('This field is Required'),
    monthlyExpenses: yup.number().required('This field is Required'),
    pendingLoan: yup
        .number()
        .typeError('This field is Required')
        .required('This field is Required'),
    savings: yup.number().required('This field is Required'),
    maxPortfolioMoney: yup.number().required('This field is Required'),
    termInsuranceCover: yup
        .number()
        .typeError('This field is Requiredsadsd')
        .required('This field is Required'),
    healthInsuranceCover: yup
        .number()
        .typeError('This field is Required')
        .required('This field is Required'),
    investingPhilosophy: yup.number().required('This field is Required'),
    investmentHorizon: yup.number().required('This field is Required'),
    monthlyIncome: yup.number().required('This field is Required'),
    incomeStability: yup.number().required('This field is Required'),
})
export type TFnaFormSchema = yup.InferType<typeof fnaFormResolverV2>

export const retirementFormResolver = yup.object().shape({
    retireAge: yup
        .number()
        .min(1)
        .required('This field is Required')
        .typeError('This field is Required'),
    corpus: yup
        .number()
        .min(1)
        .required('This field is Required')
        .typeError('This field is Required'),
    saved: yup
        .number()
        .min(1)
        .required('This field is Required')
        .typeError('This field is Required'),
    planning: yup
        .string()
        .required('This field is Required')
        .typeError('This field is Required'),
    benefitDisbursal: yup
        .string()
        .required('This field is Required')
        .typeError('This field is Required'),
})

export type TRetirementSchema = yup.InferType<typeof retirementFormResolver>
