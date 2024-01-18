import { useState } from 'react'
import { useForm } from 'react-hook-form'

export interface IFamilyDetails {
    name: string
    age: string
    gender: string
    relationship: string
    appliedPolicy: string
    share: number
    type: 'Nominee' | 'Dependent'
}
export const useClientFamily = () => {
    const [fetchedFamilyDetails, setfetchedFamilyDetails] = useState<
        IFamilyDetails[]
    >([
        {
            name: 'Amitabh',
            age: '45',
            gender: 'Male',
            relationship: 'Father',
            appliedPolicy: 'Health Insurance',
            share: 90,
            type: 'Nominee',
        },
        {
            name: 'Jaya',
            age: '25',
            gender: 'Male',
            relationship: 'Father',
            appliedPolicy: 'Health Insurance',
            share: 10,
            type: 'Nominee',
        },
    ])
    const addNewMemberForm = useForm({
        defaultValues: {
            name: '',
            age: '',
            gender: '',
            relationship: '',
        },
    })
    return { addNewMemberForm, fetchedFamilyDetails }
}
