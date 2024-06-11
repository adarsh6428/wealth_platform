import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { getCurrentDate } from 'src/utilities'
import { useCustomerContext } from '../customer'
import { IHealthApiSetObjectState } from './context'

export const useHealthInitialApiObject = () => {
    const { insuranceType } = useParams()
    const { customerData } = useCustomerContext()
    const customerPinCode =
        customerData?.customerAddresses.find(
            (item) => item.addressType === 'Permanent'
        )?.pinCode ??
        customerData?.customerAddresses.find(
            (item) => item.addressType === 'Communication'
        )?.pinCode ??
        '400001'

    const initialObjStart: IHealthApiSetObjectState = useMemo(
        () => ({
            APIKey: 'E91EF981169447A56C620FA9366A6C73EDECB9CA8555BAC01E41D8599A4E540A0F2EEC134AF82C59BA88A14DCBB87C193E3809F10E42D2C9373115B670A19895',
            PolicyDetails: [
                {
                    key: '@RECOTYPE',
                    value: 'GRID',
                },
                {
                    key: '@PORTABLITY',
                    value: 'Y',
                },
                {
                    key: '@CHANNEL_ID',
                    value: '1',
                },
                {
                    key: '@COVERAGETYPE',
                    value: 'INFF',
                },
                {
                    key: '@PED',
                    value: 'N', // For diseases (N if there is no Disease, Y if the customer has disease)
                },
                {
                    key: '@OPD', // Default N, may change
                    value: 'N',
                },
                {
                    key: '@MATERNITY',
                    value: 'N',
                },
                {
                    key: '@GLOBALCOVER',
                    value: 'N',
                },
                {
                    key: '@ZONE', // Customer Zone
                    value: 'ZONE3', // TODO: Need master, to be provided
                },
                {
                    key: '@PARENT_AGENCY_ID',
                    value: '1',
                },
                {
                    key: '@PR_PT',
                    value: '1',
                },
                {
                    key: '@IS_INDIAN_NATIONAL',
                    value: 'Y',
                },
                {
                    key: '@FREEZEDATE',
                    value: '25-07-2023',
                },
                // {
                //     key: '@PINCODE',
                //     value: '400001',
                // },
                {
                    key: '@INSURANCETYPE',
                    value: 'ACC',
                },
                // { Custom Sum Assured (filter)
                //     "key": "@PR_SA",
                //     "value": "1000000" // TODO: Custom Sum Assured needs to have min/max value?
                // },
            ],
            InsuredDetails: [],
        }),
        []
    )

    // TODO: to get the insured details from URL

    const updatePolicyDetails = initialObjStart.PolicyDetails.map((detail) => {
        if (detail.key === '@PINCODE') {
            return {
                ...detail,
                value: customerPinCode,
            }
        }
        if (detail.key === '@INSURANCETYPE') {
            return {
                ...detail,
                value: insuranceType ?? '',
            }
        }
        if (detail.key === '@FREEZEDATE') {
            return {
                ...detail,
                value: getCurrentDate(),
            }
        }
        return detail
    })

    const healthInitialApiObject = {
        ...initialObjStart,
        PolicyDetails: updatePolicyDetails,
    }
    return { healthInitialApiObject }
}
