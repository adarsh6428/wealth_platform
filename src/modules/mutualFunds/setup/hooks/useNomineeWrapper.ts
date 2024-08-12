import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { useFlutterLoopBack } from 'src/hooks'
import { authAxios, getApiUrl } from 'src/http'
import { maxDOB } from 'src/modules/addClient/constant'
import { useMFSetupFormContext } from 'src/providers'
import {
    INomineeAuthenticationDetails,
    INomineeDetailsResponse,
    NomineeDetails,
    TNomineeSchema,
    isWebUrl,
} from 'src/utilities'

export interface INomineeResponse {
    bseclientRegId: string
    nominees: INomineeDetailsResponse[]
    authenticationDetails: INomineeAuthenticationDetails[]
}
export const useNomineeWrapper = () => {
    const [nominees, setNominees] = useState<INomineeResponse>()
    const [savedForm, setSavedForm] = useState<TNomineeSchema[]>([])
    const [nomineesAuthenticated, setNomineesAuthenticated] = useState(false)
    const [searchParam] = useSearchParams()
    const [isAuthPrimaryClientOpen, setIsAuthPrimaryClientOpen] =
        useState(false)
    const {
        bseClientDetails,
        getBseClientDetails,
        openNomineeAuthentication,
        setOpenNomineeAuthentication,
        toggleIsSetupStatusOpen,
    } = useMFSetupFormContext()

    const bseClientCode =
        searchParam.get('bseId') || bseClientDetails?.bseRegistrationId || ''

    const getCustomerNominees = useQuery(
        ['getCustomerNominees', bseClientCode],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getCustomerNominees', {
                    bseClientCode,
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
                const isNomineesAuthenticated =
                    resData?.authenticationDetails?.every(
                        (item) => !!item.isAuthenticated
                    ) ?? false
                setNomineesAuthenticated(isNomineesAuthenticated)

                // update bseClientDetails nominee authentication status
                // getBseClientDetails?.refetch() // moved to addUpdateNominee
            },
        }
    )

    const isNomineeAuthenticatedResp = useMemo(
        () => !!bseClientDetails?.isNomineeAuthenticated,
        // nominees?.authenticationDetails?.every(
        //     (item) => !!item.isAuthenticated
        // ) ?? false,
        [bseClientDetails?.isNomineeAuthenticated]
    )

    const postUpdateNomineeAuthStatus = useMutation(
        ['updateNomineeAuthStatus'],
        (values: { status: 'Y' | 'N' }) =>
            authAxios.post(getApiUrl('updateNomineeAuthStatus'), {
                bseClientCode,
                status: values.status,
            }),
        {
            onSuccess: (res) => {
                getCustomerNominees.refetch()
                toggleIsSetupStatusOpen(true, undefined, {
                    replace: true,
                })
            },
            onError: (err) => console.log(err),
        }
    )

    const onLoopBack = ({ url }: { url?: string }) => {
        const params = new URL(url ?? '')?.searchParams
        const status = params?.get('STATUS') ?? ''

        // comment if bse failing
        if (status === 'SUCCESS') {
            // getCustomerNominees.refetch()
            postUpdateNomineeAuthStatus.mutate({ status: 'Y' })
            // return
        }
        // clientAuthMutation.mutate(undefined, {
        //     onSuccess: (res) => {
        //         if (isWebUrl(res.data.response)) return

        //         getBseClientDetails?.refetch()
        //         toggleIsSetupStatusOpen(true, undefined, {
        //             replace: true,
        //         })
        //     },
        // })
    }

    const { handleExternalSiteRedirect } = useFlutterLoopBack(onLoopBack)

    const authenticateNomineesBSE = useMutation(
        'authenticateNominee',
        () =>
            authAxios.get(getApiUrl('authenticateNominee', { bseClientCode })),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                if (!isWebUrl(resData?.returnUrl)) return

                if (window?.flutter_inappwebview) {
                    handleExternalSiteRedirect(resData?.returnUrl)
                } else {
                    window.open(resData?.returnUrl, '_blank')
                }
            },
            onError: () => console.log('error'),
        }
    )

    const addUpdateNominee = useMutation(
        ['addUpdateNominee'],
        (data: NomineeDetails) =>
            authAxios.post(getApiUrl('addUpdateNominee'), data),
        {
            onSuccess: () => {
                getCustomerNominees.refetch()

                // setActiveFundSetupStep(EFundSetupSteps.mandateRegistration)
                getBseClientDetails?.refetch().then((res) => {
                    const isCustomerAuthenticated =
                        res.data?.data?.response.isCustomerAuthenticated // Not using bseClientDetails since states updates asynchronously

                    if (!isCustomerAuthenticated) {
                        setIsAuthPrimaryClientOpen(true)
                    } else {
                        authenticateNomineesBSE.mutate()
                        // setOpenNomineeAuthentication(true)
                    }
                })
            },
        }
    )

    const activeNominees = useMemo(
        () => savedForm.filter((nominee) => nominee.isActive),
        [savedForm]
    )

    const handleNext = () => {
        if (addUpdateNominee.isLoading) return
        addUpdateNominee.mutate({
            bseclientRegId: bseClientCode,
            nominees: savedForm
                .filter(({ nomineeId, isActive }) => nomineeId || isActive)
                .map((nominee) => ({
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
                        nominee.dob > maxDOB
                            ? nominee.guardianPan || null
                            : null,
                })),
        })
    }

    const handleOnSave = (values: TNomineeSchema) => {
        setNomineesAuthenticated(false)
        setSavedForm((p) =>
            p.map((nominee) => (nominee?.id !== values?.id ? nominee : values))
        )
    }
    const handleOnDelete = (values: TNomineeSchema) => {
        if (values?.nomineeId) {
            setNomineesAuthenticated(false)
        }
        // to set share 100% if only 1 nominees is left active
        // if (activeNominees?.length === 2) {
        //     setSavedForm((p) => [
        //         ...p
        //             .filter((nominees) => nominees?.id !== values?.id)
        //             .map((nominee) => {
        //                 if (!nominee.isActive) return nominee
        //                 return { ...nominee, share: 100 }
        //             }),
        //         values,
        //     ])
        //     return
        // }
        setSavedForm((p) => [
            ...p.filter((nominees) => nominees?.id !== values?.id),
            values,
        ])
    }

    const handleAddNominee = () => {
        // setNomineesAuthenticated(false)
        setSavedForm((prev) => [
            ...prev,
            {
                name: '',
                relation: '',
                dob: new Date(),
                pan: '',
                share: 100,
                id: prev.length,
                nomineeId: null,
                isActive: true,
                guardianName: '',
                guardianPan: null,
            },
        ])
    }

    const handleShareSubmit = (values: Record<string, number>) => {
        setNomineesAuthenticated(false)
        setSavedForm((prev) =>
            prev.map((nominee) => ({
                ...nominee,
                share: values[nominee.id] ?? nominee.share,
            }))
        )
    }
    return {
        isNomineeAuthenticatedResp,
        handleNext,
        addUpdateNominee,
        getCustomerNominees,
        nominees,
        savedForm,
        activeNominees,
        setSavedForm,
        handleAddNominee,
        handleShareSubmit,
        handleOnSave,
        handleOnDelete,
        openNomineeAuthentication,
        setOpenNomineeAuthentication,
        nomineesAuthenticated,
        isAuthPrimaryClientOpen,
        setIsAuthPrimaryClientOpen,
    }
}
