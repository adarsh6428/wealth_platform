import { useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    EFundSetupSteps,
    EMinorAccountSetupSteps,
    useMFSetupFormContext,
} from 'src/providers'

interface IInvestingAccountDetails {
    customerId: string
    investingFor: string
    minorCustomerId?: string
    jointLife1CustomerId?: string
    jointLife2CustomerId?: string
}
export const useMFAccountSetup = () => {
    const [searchParam, setSearchParam] = useSearchParams()
    const { customerId } = useParams()
    const minorCustomerId = searchParam.get('minorClientId')
    const { jointAccountHolderDetails, setJointAccountHolderDetails } =
        useMFSetupFormContext()
    const userType = searchParam.get('investingFor') ?? ''
    const investingAccountForm = useForm({
        defaultValues: {
            investingFor: userType,
        },
    })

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
                setJointAccountHolderDetails(null) // reset joint account holder details
                const param = new URLSearchParams(searchParam)
                param.set('bseId', res.data.response.bseRegistrationId)
                if (userType === 'minor') {
                    param.set('activeStep', EFundSetupSteps.mandateRegistration)
                } else {
                    param.set('activeStep', EFundSetupSteps.nomineeDetails)
                }
                setSearchParam(param)
            },
            onError: (err) => console.log(err),
        }
    )
    const handleAccountSetupSubmit = investingAccountForm.handleSubmit(
        (values) => {
            if (postInvestingAccountDetails.isLoading) return
            if (values.investingFor === 'minor' && minorCustomerId) {
                postInvestingAccountDetails.mutate({
                    customerId: customerId ?? '',
                    investingFor: values.investingFor,
                    minorCustomerId,
                })
            } else if (values.investingFor === 'self') {
                postInvestingAccountDetails.mutate({
                    customerId: customerId ?? '',
                    investingFor: values.investingFor,
                })
            } else if (values.investingFor === 'joint') {
                postInvestingAccountDetails.mutate({
                    customerId: customerId ?? '',
                    investingFor: values.investingFor,
                    jointLife1CustomerId:
                        jointAccountHolderDetails?.[0]?.customerId ?? undefined,
                    jointLife2CustomerId:
                        jointAccountHolderDetails?.[1]?.customerId ?? undefined,
                })
            }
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
