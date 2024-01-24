import { AxiosResponse } from 'axios'
import { FC, PropsWithChildren, useEffect, useMemo, useState } from 'react'
import { useMutation, useQueries, useQuery } from 'react-query'
import { Outlet, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IAddMandate } from 'src/modules/mutualFunds'
import {
    IAddLeadContext,
    IClientInfo,
    useAddClientContext,
} from 'src/providers'
import {
    IAddMandateSignedForm,
    IBseClientDetails,
    IMinorClientDetails,
    Nullable,
} from 'src/utilities'
import { MFSetupFormContext } from './context'

export const MFSetupFormProvider: FC<PropsWithChildren> = () => {
    const { setAddClientSuccess } = useAddClientContext()
    const [bseClientDetails, setBseClientDetails] = useState<
        IBseClientDetails | undefined
    >()
    const [minorDetails, setMinorDetails] =
        useState<Nullable<IMinorClientDetails>>(null)
    const [jointAccountHolderDetails, setJointAccountHolderDetails] =
        useState<Nullable<IClientInfo[]>>(null)
    const [searchParams] = useSearchParams()
    const bseId = searchParams.get('bseId')
    const minorClientId = searchParams.get('minorClientId')
    const getBSeCustomerDetails = useQuery(
        ['getBSEClientDetails', bseId],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getBSEClientDetails', { bseId: bseId ?? '' })
            ),
        {
            onSuccess: (res) => {
                const resData = res.data.response as IBseClientDetails
                setBseClientDetails(resData)
            },
            enabled: !!bseId,
            onError: (err) => {
                console.log(err)
            },
        }
    )

    const jointHolderData = [
        bseClientDetails?.jointLife1CustomerId,
        bseClientDetails?.jointLife2CustomerId,
    ]
    const getJointHolderDetails = useQueries(
        jointHolderData
            ?.filter((item) => !!item)
            .map((id) => ({
                queryKey: ['getCustomerDetails', id],
                queryFn: (): Promise<AxiosResponse> =>
                    authAxios.get(
                        getApiUrl('getCustomerDetails', {
                            customerId: id ?? '',
                        })
                    ),
                onSuccess: (res: AxiosResponse) => {
                    const resData = res?.data?.response as IClientInfo
                    setJointAccountHolderDetails((prev) => {
                        if (!prev) return [resData]
                        const filteredData = prev.filter(
                            ({ customerId }) =>
                                customerId !== resData.customerId
                        )
                        return [...filteredData, resData]
                    })
                },
                enabled:
                    !!bseClientDetails?.jointLife1CustomerId ||
                    !!bseClientDetails?.jointLife2CustomerId,
            }))
    )

    useEffect(() => {
        setAddClientSuccess({
            callback: (data: Nullable<IClientInfo>) => {
                if (!data) return
                setJointAccountHolderDetails((prev) => {
                    if (!prev) return [data]
                    return [...prev, data]
                })
            },
        })
        return () => {
            setAddClientSuccess({
                callback: (data: IAddLeadContext['clientData']) => {},
            })
        }
    }, [setAddClientSuccess])

    const getMinorCustomer = useQuery(
        ['getCustomerDetails', minorClientId],
        () =>
            authAxios.get(
                getApiUrl('getCustomerDetails', {
                    customerId:
                        minorClientId ??
                        bseClientDetails?.minorCustomerId ??
                        '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setMinorDetails(resData)
            },
            onError: (err) => console.log(err),
            enabled: !!minorClientId || !!bseClientDetails?.minorCustomerId,
        }
    )
    const addMandate = useMutation(['addMandate'], (data: IAddMandate) =>
        authAxios.post(getApiUrl('addMandate'), data)
    )

    const uploadPhysicalMandate = useMutation(
        ['uploadPhysicalMandateForm'],
        (data: IAddMandateSignedForm) =>
            authAxios.post(getApiUrl('uploadPhysicalMandateForm'), data)
    )

    const value = useMemo(
        () => ({
            getMinorCustomer,
            bseClientDetails,
            minorDetails,
            setMinorDetails,
            jointAccountHolderDetails,
            setJointAccountHolderDetails,
            addMandate,
            uploadPhysicalMandate,
        }),
        [
            getMinorCustomer,
            addMandate,
            bseClientDetails,
            jointAccountHolderDetails,
            minorDetails,
            uploadPhysicalMandate,
        ]
    )
    return (
        <MFSetupFormContext.Provider value={value}>
            <Outlet />
        </MFSetupFormContext.Provider>
    )
}
