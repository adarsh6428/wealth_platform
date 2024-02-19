import { yup } from '..'

export const formRequestClosure = yup.object().shape({
    remark: yup.string().required('Message is required').min(3).max(200),
})

export const formSchedulingReqest = yup.object().shape({
    remark: yup.string().required('Message is required').min(3).max(200),
    date: yup.string().required('Date is required'),
})

export type TFormRequestClosure = yup.InferType<typeof formRequestClosure>
