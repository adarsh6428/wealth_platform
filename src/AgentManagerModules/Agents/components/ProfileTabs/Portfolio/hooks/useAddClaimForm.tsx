import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { addClaimFormSchema } from 'src/utilities'

export const useAddClaimForm = () => {
    const claimForm = useForm({
        defaultValues: {
            causeOfDeath: '',
            nameOfNominee: '',
            relationshipWithInsured: '',
            phoneNumberNominee: '',
        },
        resolver: yupResolver(addClaimFormSchema),
    })

    const onClaimFormSubmit = claimForm.handleSubmit((data) => {
        console.log(data)
    })

    return {
        claimForm,
        onClaimFormSubmit,
    }
}

export const useAgentHoldings = () => {
    const [searchParams] = useSearchParams()
    const [agentMFHoldings, setAgentMFHoldings] = useState([])

    const getAgentMFHoldings = useQuery(
        ['AgentHoldings'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('AgentHoldings', {
                    userId: searchParams.get('agentId') ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                console.log(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: Boolean(searchParams.get('agentId')),
        }
    )

    return {
        getAgentMFHoldings,
    }
}
