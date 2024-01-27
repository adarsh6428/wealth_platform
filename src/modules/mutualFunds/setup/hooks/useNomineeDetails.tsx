import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { maxDOB } from 'src/modules/addClient/constant'
import {
    EFundSetupSteps,
    useMFSetupFormContext,
    useMutualFundsContext,
} from 'src/providers'
import {
    INomineeDetailsResponse,
    NomineeDetails,
    Nullable,
    TNomineeDetailsFormSchema,
    addNomineeSchema,
} from 'src/utilities'

interface INomineeResponse {
    bseclientRegId: string
    nominees: INomineeDetailsResponse[]
    nomineeAuthenticationDetails: {
        isAuthenticated: boolean
        returnUrl: Nullable<string>
    }
}
export const useNomineeDetails = () => {
    const [searchParam] = useSearchParams()
    const bseClientCode = searchParam.get('bseId')
    const { setActiveFundSetupStep } = useMFSetupFormContext()
    const nomineeDetailsForm = useForm<TNomineeDetailsFormSchema>({
        resolver: yupResolver(addNomineeSchema),
        defaultValues: {
            isAuthenticated: false,
            returnUrl: null,
            nominees: [
                {
                    name: '',
                    relation: '',
                    dob: new Date(),
                    pan: '',
                    share: 100,
                    id: 0,
                    nomineeId: null,
                    isActive: true,
                    guardianName: '',
                    guardianPan: null,
                },
            ],
        },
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
                nomineeDetailsForm.reset({
                    isAuthenticated:
                        resData?.nomineeAuthenticationDetails?.isAuthenticated,
                    returnUrl: resData?.nomineeAuthenticationDetails?.returnUrl,
                    nominees: resData?.nominees?.map((nominee, index) => ({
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
                    })),
                })
            },
        }
    )

    // const authenticateNominee = useQuery(
    //     ['authenticateNominee'],
    //     () =>
    //         authAxios.get(
    //             getApiUrl('authenticateNominee', {
    //                 bseClientCode: bseClientCode ?? '',
    //             })
    //         ),
    //     {
    //         enabled: false,
    //     }
    // )

    const addUpdateNominee = useMutation(
        ['addUpdateNominee'],
        (data: NomineeDetails) =>
            authAxios.post(getApiUrl('addUpdateNominee'), data),
        {
            onSuccess: (res) => {
                // authenticateNominee.refetch()
                getCustomerNominees.refetch()
                const resData: INomineeDetailsResponse = res.data.response
                nomineeDetailsForm
                    .watch('nominees')
                    .map((_, index) =>
                        nomineeDetailsForm.setValue(
                            `nominees.${index}.nomineeId`,
                            resData.nomineeId
                        )
                    )
                setActiveFundSetupStep(EFundSetupSteps.mandateRegistration)
            },
        }
    )

    const handleNext = nomineeDetailsForm.handleSubmit((values) => {
        // const areNomineesAuthenticated = values.nominees?.some(
        //     (nominee) => nominee.isAuthenticated === false
        // )
        // if (areNomineesAuthenticated) {
        //     authenticateNominee.refetch()
        //     return
        // }
        if (addUpdateNominee.isLoading) return
        addUpdateNominee.mutate({
            bseclientRegId: bseClientCode ?? '',
            nominees: values.nominees.map((nominee) => ({
                authenticationmode: 'AU',
                dob: format(nominee.dob, 'yyyy-MM-dd'),
                isactive: nominee.isActive ?? true,
                leinumber: null,
                leivalidity: null,
                nomineeId: nominee.nomineeId ?? null,
                nomineeName: nominee.name,
                pan: nominee.pan,
                relationshipwithcustomer: nominee.relation,
                sharevalue: nominee.share,
                guardianName:
                    nominee.dob > maxDOB ? nominee.guardianName : null,
                guardianPan: nominee.dob > maxDOB ? nominee.guardianPan : null,
            })),
        })
        // setIsMutualFundSetupComplete(true)
        // setIsFundSetupStatusOpen(true)
    })
    return {
        nomineeDetailsForm,
        handleNext,
        addUpdateNominee,
        getCustomerNominees,
    }
}
