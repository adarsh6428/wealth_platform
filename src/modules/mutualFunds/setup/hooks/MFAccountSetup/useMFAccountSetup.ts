import { useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    EFundSetupSteps,
    EMinorAccountSetupSteps,
    useMutualFundsContext,
} from 'src/providers'

interface IInvestingAccountDetails {
    customerId: string
    investingFor: string
    minorCustomerId?: string
    jointLife1CustomerId?: string
    jointLife2CustomerId?: string
}
export const useMFAccountSetup = () => {
    const investingAccountForm = useForm({
        defaultValues: {
            investingFor: 'self',
        },
    })
    const { customerId } = useParams()
    const { setActiveFundSetupStep } = useMutualFundsContext()

    const [searchParam, setSearchParam] = useSearchParams()

    const activeStep = (searchParam.get('minorSetupStep') ??
        EMinorAccountSetupSteps.detailsAndDocs) as EMinorAccountSetupSteps

    const setActiveStep = useCallback(
        (step: EMinorAccountSetupSteps) => {
            const prev = new URLSearchParams(searchParam)
            prev.set('minorSetupStep', step)
            setSearchParam(prev)
        },
        [searchParam, setSearchParam]
    )
    const postInvestingAccountDetails = useMutation(
        ['postInvestingAccountDetails'],
        (data: IInvestingAccountDetails) =>
            authAxios.post(getApiUrl('postInvestingAccountDetails'), data),
        {
            onSuccess: (res) => {
                const param = new URLSearchParams(searchParam)
                param.set('bseId', res.data.response.bseRegistrationId)
                console.log(res.data.response.bseRegistrationId)

                param.set('activeStep', EFundSetupSteps.nomineeDetails)
                setSearchParam(param)
            },
            onError: (err) => console.log(err),
        }
    )
    const handleAccountSetupSubmit = investingAccountForm.handleSubmit(
        (values) => {
            if (postInvestingAccountDetails.isLoading) return
            postInvestingAccountDetails.mutate({
                customerId: customerId ?? '',
                investingFor: values.investingFor,
            })
        }
    )

    return {
        investingAccountForm,
        activeStep,
        setActiveStep,
        handleAccountSetupSubmit,
        postInvestingAccountDetails,
    }
}
