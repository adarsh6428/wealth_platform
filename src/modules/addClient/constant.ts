import { addDays, subDays } from 'date-fns'

export const today = new Date()
export const tomorrow = addDays(today, 1)
const yesterday = subDays(today, 1)
export const maxDOB = new Date(
    yesterday.setFullYear(yesterday.getFullYear() - 18)
)

export const GenderMap = {
    f: 'female',
    m: 'male',
    o: 'transgender',
}

export const ReverseGenderMap = {
    Female: 'f',
    Male: 'm',
    Transgender: 'o',
}

export const COUNTRY_INDIA = 'India'

export const AllowedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/pdf',
]

export const ProfileShortName = 'CPHO'
