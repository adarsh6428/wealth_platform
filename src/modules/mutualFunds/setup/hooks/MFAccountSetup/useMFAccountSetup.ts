import { useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    EFundSetupSteps,
    EMinorAccountSetupSteps,
    useLoginStore,
    useMFSetupFormContext,
} from 'src/providers'
import { Nullable } from 'src/utilities'

interface IInvestingAccountDetails {
    customerId: string
    investingFor: string
    minorCustomerId?: string
    jointLife1CustomerId?: string
    jointLife2CustomerId?: string
    createdUpdatedBy?: Nullable<Date>
}

interface ICreateBSEResponse {
    bseRegistrationId: string
    parentCustomerId: Nullable<string>
    selfCustomerId: Nullable<string>
    minorCustomerId: Nullable<string>
    jointLife1CustomerId: Nullable<string>
    jointLife2CustomerId: Nullable<string>
    requestString: string
    responseString: string
    registeredOnBse: string
    failedMessage: string
    lastApiStatus: string
    isNomineeAuthenticated: boolean
    investingFor: string
    primaryCustomerId: string
}
export interface InvestingAccountSchema {
    investingFor: string
    bseId: string
    jointHolders: Record<string, boolean>
}

export const useMFAccountSetup = () => {
    const [searchParam, setSearchParam] = useSearchParams()
    const { customerId } = useParams()
    const queryClient = useQueryClient()
    const minorCustomerId = searchParam.get('minorClientId')
    const {
        setJointAccountHolderDetails,
        getMinorCustomer,
        bseClientOptions,
        bseClientDetails,
        availableJointHolders,
        jointAccountHolderDetails,
        availableMinorHolders,
    } = useMFSetupFormContext()
    const userType = searchParam.get('investingFor') ?? ''
    const bseId =
        searchParam.get('bseId') || bseClientDetails?.bseRegistrationId || ''
    const { loggedInData: userLoggedInData } = useLoginStore()
    const defaultBseId =
        userType?.toLowerCase() === 'joint' && !bseClientOptions && bseId
            ? bseId
            : bseClientOptions?.find(
                  ({ bseRegistrationId }) => bseRegistrationId === bseId
              )?.bseRegistrationId ?? ''

    const investingAccountForm = useForm<InvestingAccountSchema>({
        defaultValues: {
            investingFor: userType,
            bseId: defaultBseId,
            jointHolders: {},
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
                const param = new URLSearchParams(searchParam)
                const response = res.data.response as ICreateBSEResponse
                if (response?.investingFor?.toLowerCase() !== 'joint') {
                    setJointAccountHolderDetails(null) // reset joint account holder details
                }
                if (
                    response?.investingFor?.toLowerCase() === 'joint' &&
                    !bseClientOptions?.some(
                        ({ bseRegistrationId }) =>
                            bseRegistrationId === response?.bseRegistrationId
                    )
                ) {
                    queryClient.refetchQueries([
                        'getBseDetails',
                        customerId,
                        'joint',
                    ])
                }
                param.set('bseId', response?.bseRegistrationId)
                param.set('stat', 'true')
                if (userType === 'minor') {
                    getMinorCustomer?.refetch()
                    param.set('activeStep', EFundSetupSteps.mandateRegistration)
                } else {
                    param.set('activeStep', EFundSetupSteps.nomineeDetails)
                }
                param.delete('editAcc')
                setSearchParam(param, { replace: true })
            },
            onError: (err) => console.log(err),
        }
    )
    const handleAccountSetupSubmit = investingAccountForm.handleSubmit(
        (values) => {
            if (postInvestingAccountDetails.isLoading) return
            if (
                values.investingFor?.toLowerCase() === 'joint' &&
                bseClientOptions?.some(
                    ({ bseRegistrationId }) =>
                        bseRegistrationId === values.bseId
                )
            ) {
                const selectBseAccount = bseClientOptions?.find(
                    ({ bseRegistrationId }) =>
                        bseRegistrationId === values.bseId
                )
                const jointHolders = [
                    availableJointHolders[
                        selectBseAccount?.jointLife1CustomerId ?? ''
                    ],
                    availableJointHolders[
                        selectBseAccount?.jointLife2CustomerId ?? ''
                    ],
                ].filter(Boolean)
                setJointAccountHolderDetails(jointHolders) // reset joint account holder details
                const param = new URLSearchParams(searchParam)
                param.set('stat', 'true')
                param.set('bseId', values.bseId)
                param.delete('editAcc')
                setSearchParam(param)
                return
            }
            if (values.investingFor === 'minor' && minorCustomerId) {
                postInvestingAccountDetails.mutate({
                    customerId: customerId ?? '',
                    investingFor: values.investingFor,
                    minorCustomerId,
                    createdUpdatedBy: userLoggedInData?.loginTime,
                })
            } else if (values.investingFor === 'self') {
                postInvestingAccountDetails.mutate({
                    customerId: customerId ?? '',
                    investingFor: values.investingFor,
                    createdUpdatedBy: userLoggedInData?.loginTime,
                })
            } else if (values.investingFor === 'joint') {
                // const jointLife1CustomerId = Object.entries(
                //     values.jointHolders
                // ).find(([key, value]) => !!value)?.[0]
                // const jointLife2CustomerId = Object.entries(
                //     values.jointHolders
                // ).find(
                //     ([key, value]) => !!value && key !== jointLife1CustomerId
                // )?.[0]
                postInvestingAccountDetails.mutate({
                    customerId: customerId ?? '',
                    investingFor: values.investingFor,
                    jointLife1CustomerId:
                        jointAccountHolderDetails?.[0]?.customerId ?? undefined,
                    jointLife2CustomerId:
                        jointAccountHolderDetails?.[1]?.customerId ?? undefined,
                    createdUpdatedBy: userLoggedInData?.loginTime,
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
        availableJointHolders,
        availableMinorHolders,
    }
}
