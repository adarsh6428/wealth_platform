import { AxiosResponse } from 'axios'
import { FC, PropsWithChildren, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { Outlet, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IAddMandate } from 'src/modules/mutualFunds'
import { IAddLeadContext, useAddClientContext } from 'src/providers'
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
        useState<IAddLeadContext['clientData'][]>()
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
                const resData = res.data.response
                setBseClientDetails(resData)
            },
            enabled: !!bseId,
            onError: (err) => {
                console.log(err)
            },
        }
    )

    useEffect(() => {
        setAddClientSuccess({
            callback: (data: IAddLeadContext['clientData']) => {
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
                    customerId: minorClientId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setMinorDetails(resData)
            },
            onError: (err) => console.log(err),
            enabled: !!minorClientId,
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
            bseClientDetails,
            minorDetails,
            setMinorDetails,
            jointAccountHolderDetails,
            setJointAccountHolderDetails,
            addMandate,
            uploadPhysicalMandate,
        }),
        [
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
