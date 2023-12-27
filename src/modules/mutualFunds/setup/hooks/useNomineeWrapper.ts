import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { useFlutterLoopBack } from 'src/hooks/useFlutterLoopBack'
import { authAxios, getApiUrl } from 'src/http'
import { maxDOB } from 'src/modules/addClient/constant'
import { EFundSetupSteps, useMutualFundsContext } from 'src/providers'
import {
    INomineeDetailsResponse,
    NomineeDetails,
    Nullable,
    TNomineeSchema,
} from 'src/utilities'

interface INomineeResponse {
    bseclientRegId: string
    nominees: INomineeDetailsResponse[]
    nomineeAuthenticationDetails: {
        isAuthenticated: boolean
        returnUrl: Nullable<string>
    }
}
export const useNomineeWrapper = () => {
    const [nominees, setNominees] = useState<INomineeResponse>()
    const [savedForm, setSavedForm] = useState<TNomineeSchema[]>([])
    const [searchParam] = useSearchParams()
    const bseClientCode = searchParam.get('bseId')
    const { setActiveFundSetupStep } = useMutualFundsContext()
    const { handleExternalSiteRedirect } = useFlutterLoopBack(() => {
        getCustomerNominees.refetch()
    })

    const getCustomerNominees = useQuery(
        ['getCustomerNominees'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getCustomerNominees', {
                    bseClientCode: bseClientCode ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData: INomineeResponse = res.data.response
                const formValues = resData?.nominees?.map((nominee, index) => ({
                    name: nominee.nomineeName,
                    relation: nominee.relationshipwithcustomer,
                    dob: new Date(nominee.dob),
                    pan: nominee.pan,
                    share: nominee.sharevalue,
                    id: index,
                    isActive: nominee.isactive,
                    nomineeId: nominee.nomineeId,
                    guardianName: nominee.guardianName,
                    guardianPan: nominee.guardianPan,
                }))
                setSavedForm(formValues)
                setNominees(resData)
            },
        }
    )

    const addUpdateNominee = useMutation(
        ['addUpdateNominee'],
        (data: NomineeDetails) =>
            authAxios.post(getApiUrl('addUpdateNominee'), data),
        {
            onSuccess: () => {
                getCustomerNominees.refetch()
                setActiveFundSetupStep(EFundSetupSteps.mandateRegistration)
            },
        }
    )

    const handleNext = () => {
        if (addUpdateNominee.isLoading) return
        addUpdateNominee.mutate({
            bseclientRegId: bseClientCode ?? '',
            nominees: savedForm.map((nominee) => ({
                authenticationmode: 'AU',
                dob: format(nominee.dob, 'yyyy-MM-dd'),
                isactive: nominee.isActive ?? true,
                leinumber: null,
                leivalidity: null,
                nomineeId: nominee.nomineeId || null,
                nomineeName: nominee.name,
                pan: nominee.pan,
                relationshipwithcustomer: nominee.relation,
                sharevalue: nominee.share,
                guardianName:
                    nominee.dob > maxDOB ? nominee.guardianName : null,
                guardianPan:
                    nominee.dob > maxDOB ? nominee.guardianPan || null : null,
            })),
        })
    }

    const handleOnSave = (values: TNomineeSchema) => {
        setSavedForm((p) =>
            p.map((nominee) => (nominee?.id !== values?.id ? nominee : values))
        )
    }
    const handleOnDelete = (values: TNomineeSchema) => {
        setSavedForm((p) => [
            ...p.filter((nominees) => nominees?.id !== values?.id),
            values,
        ])
    }

    const handleAddNominee = () => {
        setSavedForm((prev) => [
            ...prev,
            {
                name: '',
                relation: '',
                dob: new Date(),
                pan: '',
                share: 1,
                id: prev.length,
                nomineeId: null,
                isActive: true,
                guardianName: '',
                guardianPan: null,
            },
        ])
    }

    const handleAuthenticateNominee = () => {
        if (!nominees?.nomineeAuthenticationDetails?.returnUrl) return
        if (window.flutter_inappwebview) {
            handleExternalSiteRedirect(
                nominees?.nomineeAuthenticationDetails?.returnUrl
            )
            return
        }
        window.open(nominees?.nomineeAuthenticationDetails?.returnUrl, '_blank')
    }

    const handleShareSubmit = (values: Record<string, number>) => {
        setSavedForm((prev) =>
            prev.map((nominee) => ({
                ...nominee,
                share: values[nominee.id] ?? nominee.share,
            }))
        )
    }
    return {
        handleNext,
        addUpdateNominee,
        getCustomerNominees,
        nominees,
        savedForm,
        setSavedForm,
        handleAddNominee,
        handleAuthenticateNominee,
        handleShareSubmit,
        handleOnSave,
        handleOnDelete,
    }
}
