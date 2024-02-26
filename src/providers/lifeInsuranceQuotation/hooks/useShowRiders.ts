import { AxiosError, AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQueries } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { InputValue, RiderDetail } from 'src/utilities'
import { IGenericInsuranceField } from '..'

interface IUseShowRidersProps {
    riderDetails: RiderDetail[]
}

export const useShowRiders = ({ riderDetails }: IUseShowRidersProps) => {
    const [ridersData, setRidersData] = useState<InputValue[]>([])
    const riders = useMemo(() => {
        const json = riderDetails.map(({ ProductId, ProductName }) => ({
            label: ProductName,
            value: ProductId,
        }))
        return json
    }, [riderDetails])
    // const [ridersData, setRidersData] = useState<InputValue[]>([])
    const riderQueries = useQueries(
        riders.map(({ value }) => ({
            queryKey: ['getLifePlanInitialValues', value],
            queryFn: () =>
                authAxios.get(
                    getApiUrl('getLifePlanInitialValues', {
                        productId: value.toString() ?? '',
                        id: (0).toString(),
                    })
                ),
            onSuccess: (res: AxiosResponse) => {
                const data = JSON.parse(res.data.response) as InputValue
                setRidersData((p) => [...p, data])
            },
            onError: (err: AxiosError) => {
                console.log(err)
            },
            enabled: !ridersData.some(
                (rider) => rider.ProductMaster.ProductId === value
            ),
        }))
    )

    console.log({ ridersData })

    const riderWithFields = useMemo(() => {
        const riders = ridersData.map((rider) => {
            const { ProductId, ProductName, Description } = rider.ProductMaster
            const { InputOutputFields } = rider
            const isSumAssuredShown =
                InputOutputFields.SA !== 0 && InputOutputFields.SA !== 2
            const SumAssuredField = {
                fieldType: 'number',
                id: `RD_SA_${ProductId}`,
                label: 'Sum Assured',
                hidden: !isSumAssuredShown,
            }
            const PT = {
                fieldType: 'dropdown',
                id: `RD_PT_${ProductId}`,
                label: 'Policy Term',
                hidden: true,
            }
            const PPT = {
                fieldType: 'dropdown',
                id: `RD_PPT_${ProductId}`,
                label: 'Premium Paying Term',
                hidden: true,
            }
            return {
                id: `RD_ID_${ProductId}`,
                label: ProductName,
                description: Description,
                fields: [SumAssuredField, PT, PPT] as IGenericInsuranceField[],
            }
        })
        return riders
    }, [ridersData])

    // const ridersData = useMemo(() => {
    //     const check = !riderQueries?.some((query) => query.isFetched)
    //     if (check) {
    //         return []
    //     }
    //     const data = riderQueries?.map((query) => {
    //         if (query.isError && query?.error?.request?.data?.response) {
    //             const data = JSON.parse(
    //                 JSON.parse(query?.error?.request?.data.response)
    //             ) as InputValue
    //             return data
    //         }

    //         const data = JSON.parse(
    //             JSON.parse(query.data?.data?.response)
    //         ) as InputValue
    //         return data
    //     })
    //     return data ?? []
    // }, [riderQueries])

    // const getRiderInitialValue = useMutation(
    //     ['getLifePlanInitialValues'],
    //     (productId: string): Promise<AxiosResponse> =>
    //         authAxios.get(
    //             getApiUrl('getLifePlanInitialValues', {
    //                 productId: productId ?? '',
    //                 id: (0).toString(),
    //             })
    //         ),

    //     {
    //         onSuccess: (res) => {
    //             console.log(res.data.response)
    //         },
    //         // eslint-disable-next-line @typescript-eslint/no-explicit-any
    //         onError: (err: any) => {
    //             console.log(err)
    //             if (err?.request?.data.response) {
    //                 const data = JSON.parse(
    //                     JSON.parse(err?.request?.data.response)
    //                 ) as InputValue
    //                 // setRidersData((p) => [...p, data])
    //             }
    //         },
    //     }
    // )

    return { riders, riderWithFields }
}
