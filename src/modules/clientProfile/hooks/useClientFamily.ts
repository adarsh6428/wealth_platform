import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IFamilyDetails } from 'src/utilities'

export interface IFormattedFamilyDetails {
    label: string
    value: IDetail[]
}
export interface IDetail {
    name: string
    customerId: string
    relation: string
    bseregistrationid: string
}

export const useClientFamily = () => {
    const { customerId } = useParams()
    const [fetchedFamilyDetails, setFetchedFamilyDetails] =
        useState<IFamilyDetails[]>()
    const getFamilyMembers = useQuery(
        ['getFamilyMembers', customerId],
        () =>
            authAxios.get(
                getApiUrl('getFamilyMembers', { customerId: customerId ?? '' })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data.response
                setFetchedFamilyDetails(resData)
            },
            enabled: !!customerId && !fetchedFamilyDetails?.length,
        }
    )

    const familyDetails: IFormattedFamilyDetails[] = useMemo(() => {
        if (!fetchedFamilyDetails) return []
        const formattedFamilyDetails = {
            Minors: fetchedFamilyDetails
                .filter((family) => family.familytype === 'MINOR')
                .map((item) => ({
                    name: item.familydetails.fullName,
                    customerId: item.familydetails.customerId,
                    relation: item.familydetails.parentRelationship,
                    bseregistrationid: item.bseregistrationid,
                })),
            Joint: fetchedFamilyDetails
                .filter((family) => family.familytype === 'JOINT')
                .map((item) => ({
                    name: item.familydetails.fullName,
                    customerId: item.familydetails.customerId,
                    relation: item.familydetails.parentRelationship,
                    bseregistrationid: item.bseregistrationid,
                })),
        }

        const connectedJointHolders = formattedFamilyDetails.Joint.reduce(
            (acc: IFormattedFamilyDetails[], curr) => {
                const existingKeyValue = acc.find(
                    (item) => item.label === curr.bseregistrationid
                )

                if (existingKeyValue) {
                    existingKeyValue.value.push(curr)
                } else {
                    acc.push({
                        label: curr.bseregistrationid,
                        value: [curr],
                    })
                }

                return acc
            },
            []
        )

        const formattedArray = [
            {
                label: 'Minors',
                value: formattedFamilyDetails.Minors,
            },
            ...connectedJointHolders.map((item) => ({
                label: `Joint (${item.value
                    ?.map((item) => item.name?.[0])
                    .join('')})`,
                value: item.value,
            })),
        ]

        return formattedArray
    }, [fetchedFamilyDetails])

    return { familyDetails }
}
