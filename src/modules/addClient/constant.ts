import { addDays, subDays } from 'date-fns'
import { countryMasters } from 'src/utilities/masters'

export const today = new Date()
export const tomorrow = addDays(today, 1)
const yesterday = subDays(today, 1)
export const maxDOB = new Date(
    yesterday.setFullYear(yesterday.getFullYear() - 18)
)

export const GenderMap = {
    f: 'female',
    m: 'male',
    o: 'Others',
}

export const ReverseGenderMap = {
    female: 'f',
    male: 'm',
    Others: 'o',
}

export const CustomAddressCountryMasters = countryMasters.map((country) => ({
    label: country.label,
    value: country.label,
}))

export const COUNTRY_INDIA = 'India'
