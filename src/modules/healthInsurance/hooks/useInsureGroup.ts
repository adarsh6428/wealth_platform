import { useMemo } from 'react'
import { useCustomerContext } from 'src/providers'

export const useInsureGroup = () => {
    const { customerData } = useCustomerContext()

    const insureGroup = useMemo(
        () => [
            {
                label: 'User',
                insurerCategory: 'user',
                isActive: true,
                insurerMember: [
                    {
                        label: 'You',
                        memberType: 'self',
                        dob: customerData?.dob,
                        isActive: true,
                    },
                    {
                        label: 'Spouse',
                        memberType: 'spouse',
                        dob: '',
                        isActive: false,
                    },
                ],
            },
            {
                label: 'Children',
                insurerCategory: 'child',
                isActive: false,
                insurerMember: [
                    {
                        label: 'Son',
                        memberType: 'son',
                        dob: '',
                        isActive: false,
                    },
                    {
                        label: 'Daughter',
                        memberType: 'daughter',
                        dob: '',
                        isActive: false,
                    },
                ],
            },
            {
                label: 'Parents',
                insurerCategory: 'parents',
                isActive: false,
                insurerMember: [
                    {
                        label: 'Father',
                        memberType: 'father',
                        dob: '',
                        isActive: false,
                    },
                    {
                        label: 'Mother',
                        memberType: 'mother',
                        dob: '',
                        isActive: false,
                    },
                ],
            },
            {
                label: 'Grand Parent',
                insurerCategory: 'grandparent',
                isActive: false,
                insurerMember: [
                    {
                        label: 'Grand Father',
                        memberType: 'gfather',
                        dob: '',
                        isActive: false,
                    },
                    {
                        label: 'Grand Mother',
                        value: 'gmother',
                        dob: '',
                        isActive: false,
                    },
                ],
            },
            {
                label: 'In-Laws',
                insurerCategory: 'inlaws',
                isActive: false,
                insurerMember: [
                    {
                        label: 'Father in Law',
                        memberType: 'fatherinlaw',
                        dob: '',
                        isActive: false,
                    },
                    {
                        label: 'Mother in Law',
                        memberType: 'motherinlaw',
                        dob: '',
                        isActive: false,
                    },
                ],
            },
        ],
        [customerData]
    )

    return insureGroup
}

export const insureGroupAllowDuplicate: string[] = ['child']
