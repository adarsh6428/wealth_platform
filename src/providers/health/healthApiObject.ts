import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { getCurrentDate } from 'src/utilities'
import { useLoginStore } from '../authUserLogin'
import { useCustomerContext } from '../customer'
import { IHealthApiSetObjectState } from './context'

export const useHealthInitialApiObject = () => {
    const { insuranceType } = useParams()
    const { customerData } = useCustomerContext()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const customerPinCode =
        customerData?.customerAddresses.find(
            (item) => item.addressType === 'Permanent'
        )?.pinCode ??
        customerData?.customerAddresses.find(
            (item) => item.addressType === 'Communication'
        )?.pinCode ??
        '400001'
    const isIndianNational = customerData?.customerAddresses.some(
        (item) => item.countryName.toLowerCase() === 'india'
    )
        ? 'Y'
        : 'N'

    const healthInitialApiObject: IHealthApiSetObjectState = useMemo(
        () => ({
            APIKey: 'E91EF981169447A56C620FA9366A6C73EDECB9CA8555BAC01E41D8599A4E540A0F2EEC134AF82C59BA88A14DCBB87C193E3809F10E42D2C9373115B670A19895',
            PolicyDetails: [
                {
                    key: '@RECOTYPE',
                    value: 'GRID',
                },
                // {
                //     key: '@PORTABLITY',
                //     value: 'Y',
                // },
                // {
                //     key: '@CHANNEL_ID',
                //     value: '1',
                // },
                {
                    key: '@COVERAGETYPE',
                    value: 'INFF',
                },
                {
                    key: '@PED',
                    value: 'N', // For diseases (N if there is no Disease, Y if the customer has disease)
                },
                // {
                //     key: '@OPD', // Default N, may change
                //     value: 'N',
                // },
                // {
                //     key: '@MATERNITY',
                //     value: 'N',
                // },
                // {
                //     key: '@GLOBALCOVER',
                //     value: 'N',
                // },
                // {
                //     key: '@ZONE', // Customer Zone
                //     value: 'ZONE3', // TODO: Need master, to be provided
                // },
                // {
                //     key: '@PARENT_AGENCY_ID',
                //     value: '1',
                // },
                // {
                //     key: '@PR_PT',
                //     value: '1',
                // },
                {
                    key: '@IS_INDIAN_NATIONAL',
                    value: isIndianNational,
                },
                {
                    key: '@FREEZEDATE',
                    value: getCurrentDate() ?? '',
                },
                {
                    key: '@PINCODE',
                    value: customerPinCode ?? '',
                },
                {
                    key: '@INSURANCETYPE',
                    value: insuranceType ?? 'ACC',
                },
                {
                    key: '@AGENT_ID',
                    value: userLoggedInData?.userid ?? '',
                },
                {
                    key: '@CUSTOMER_ID',
                    value: customerData?.customerId ?? '',
                },
                // { Custom Sum Assured (filter)
                //     "key": "@PR_SA",
                //     "value": "1000000" // TODO: Custom Sum Assured needs to have min/max value?
                // },
            ],
            InsuredDetails: [],
        }),
        [
            customerData?.customerId,
            customerPinCode,
            insuranceType,
            isIndianNational,
            userLoggedInData?.userid,
        ]
    )

    // TODO: to get the insured details from URL

    // const updatePolicyDetails = initialObjStart.PolicyDetails.map((detail) => {
    //     if (detail.key === '@PINCODE') {
    //         return {
    //             ...detail,
    //             value: customerPinCode,
    //         }
    //     }
    //     if (detail.key === '@INSURANCETYPE') {
    //         return {
    //             ...detail,
    //             value: insuranceType ?? '',
    //         }
    //     }
    //     if (detail.key === '@FREEZEDATE') {
    //         return {
    //             ...detail,
    //             value: getCurrentDate(),
    //         }
    //     }
    //     if (detail.key === '@AGENT_ID') {
    //         return {
    //             ...detail,
    //             value: userLoggedInData?.userid,
    //         }
    //     }
    //     if (detail.key === '@CUSTOMER_ID') {
    //         return {
    //             ...detail,
    //             value: customerData?.customerId,
    //         }
    //     }
    //     return detail
    // })

    // const healthInitialApiObject = {
    //     ...initialObjStart,
    //     PolicyDetails: initialObjStart,
    // }
    return { healthInitialApiObject }
}
