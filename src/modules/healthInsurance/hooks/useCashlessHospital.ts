import { SetStateAction, useState } from 'react'
import { useHealthContext } from 'src/providers'
import { IHealthApiSetObjectState } from 'src/utilities'
import { HospitalsInArea } from '../health.constants'
import { useHealthApiValues } from './useUpdateHealthObj'

export const useCashlessHospital = () => {
    const [searchInput, setSearchInput] = useState<string>('')
    const [isModalDialogOpen, setIsModalDialogOpen] = useState<boolean>(false)
    const updateHealthObject = useHealthApiValues()
    const { apiHealthData } = useHealthContext()

    const pinObject = apiHealthData?.PolicyDetails.find(
        (item: { key: string; value: string }) => item.key === '@PINCODE'
    )

    const [userPinCode, setUserPinCode] = useState<string | undefined>(
        pinObject?.value ?? undefined
    )

    const handleSearchChange = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchInput(event.target.value)
    }

    const handlePinCodeChange = (event: { target: { value: string } }) => {
        const inputValue = event.target.value
        const numericValue = inputValue.replace(/[^\d]/g, '')
        const truncatedValue = numericValue.slice(0, 6)
        setUserPinCode(truncatedValue)
    }

    const filteredHospitals = HospitalsInArea.filter((hospital) =>
        hospital.name.toLowerCase().includes(searchInput.toLowerCase())
    )

    const handlePinCodeDialog = () => {
        const updatedPolicyDetails = apiHealthData?.PolicyDetails.map(
            (entry) =>
                entry.key === '@PINCODE'
                    ? { ...entry, value: userPinCode ?? '' }
                    : entry
        ) as IHealthApiSetObjectState['PolicyDetails']

        updateHealthObject('PolicyDetails', updatedPolicyDetails)
        setIsModalDialogOpen(!isModalDialogOpen)
    }

    return {
        handlePinCodeDialog,
        handleSearchChange,
        filteredHospitals,
        isModalDialogOpen,
        userPinCode,
        handlePinCodeChange,
    }
}
