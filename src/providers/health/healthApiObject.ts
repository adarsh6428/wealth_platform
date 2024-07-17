import { useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { IHealthApiSetObjectState } from 'src/utilities'
import { useLoginStore } from '../authUserLogin'
import { useCustomerContext } from '../customer'

export const useHealthInitialApiObject = () => {
    const { insuranceType } = useParams()
    const [searchParams] = useSearchParams()
    const { customerId } = useParams()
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

    const initialApiObject: IHealthApiSetObjectState = {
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
                key: '@COVERAGETYPE', // Cover type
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
            //     value: 'ZONE3',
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
                value: 'Y',
            },
            // {
            //     key: '@FREEZEDATE',
            //     value: '',
            // },
            {
                key: '@PINCODE',
                value: '',
            },
            {
                key: '@INSURANCETYPE',
                value: 'ACC',
            },
            {
                key: '@AGENT_ID',
                value: '',
            },
            {
                key: '@CUSTOMER_ID',
                value: '',
            },
            // { Custom Sum Assured (filter)
            //     "key": "@PR_SA",
            //     "value": "1000000"
            // },
        ],
        InsuredDetails: [],
    }

    const updatePolicyDetails = useMemo(
        () =>
            initialApiObject.PolicyDetails.map((detail) => {
                if (detail.key === '@PINCODE') {
                    return {
                        ...detail,
                        value: customerPinCode,
                    }
                }
                if (detail.key === '@INSURANCETYPE') {
                    return {
                        ...detail,
                        value:
                            insuranceType ??
                            searchParams.get('insuranceType') ??
                            '',
                    }
                }
                // if (detail.key === '@FREEZEDATE') {
                //     return {
                //         ...detail,
                //         value: getCurrentDate(),
                //     }
                // }
                if (detail.key === '@IS_INDIAN_NATIONAL') {
                    return {
                        ...detail,
                        value: 'Y',
                    }
                }
                if (detail.key === '@AGENT_ID') {
                    return {
                        ...detail,
                        value: userLoggedInData?.userid,
                    }
                }
                if (detail.key === '@CUSTOMER_ID') {
                    return {
                        ...detail,
                        value: customerId ?? '',
                    }
                }
                return detail
            }),
        [
            customerId,
            customerPinCode,
            initialApiObject.PolicyDetails,
            insuranceType,
            searchParams,
            userLoggedInData?.userid,
        ]
    )

    const healthInitialApiObject = {
        ...initialApiObject,
        PolicyDetails: updatePolicyDetails,
    } as IHealthApiSetObjectState

    return { healthInitialApiObject }
}
