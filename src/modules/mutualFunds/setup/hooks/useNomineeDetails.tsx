import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { EFundSetupSteps, useMutualFundsContext } from 'src/providers'
import { TNomineeDetailsFormSchema, addNomineeSchema } from 'src/utilities'

interface Nominee {
    nomineeName: string
    relationshipwithcustomer: string
    dob: string
    pan: string
    authenticationmode: string
    sharevalue: number
    leinumber: string | null
    leivalidity: string | null
    nomineeId: string | null
    isactive: boolean
}

interface NomineeDetails {
    bseclientRegId: string
    nominees: Nominee[]
}

interface INomineeResponse {
    customerid: string
    isMinor: boolean
    nomineeName: string
    relationshipwithcustomer: string
    dob: string
    pan: string
    authenticationmode: string
    sharevalue: number
    leinumber: null | string
    leivalidity: null | string
    nomineeId: string
    isactive: boolean
}
export const useNomineeDetails = () => {
    const [searchParam] = useSearchParams()
    const bseClientCode = searchParam.get('bseId')
    const { customerId } = useParams()
    const { setActiveFundSetupStep } = useMutualFundsContext()
    const nomineeDetailsForm = useForm<TNomineeDetailsFormSchema>({
        resolver: yupResolver(addNomineeSchema),
        defaultValues: {
            nominees: [
                {
                    name: '',
                    relation: '',
                    dob: new Date(),
                    pan: '',
                    share: 100,
                    id: 1,
                    nomineeId: null,
                    isActive: true,
                    isAuthenticated: false,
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
                const resData: INomineeResponse[] = res.data.response.nominees
                nomineeDetailsForm.reset({
                    nominees: resData?.map((nominee, index) => ({
                        name: nominee.nomineeName,
                        relation: nominee.relationshipwithcustomer,
                        dob: new Date(nominee.dob),
                        pan: nominee.pan,
                        share: nominee.sharevalue,
                        id: index,
                        isActive: nominee.isactive,
                        nomineeId: nominee.nomineeId,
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
                const resData: INomineeResponse = res.data.response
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
