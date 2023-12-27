import { addDays } from 'date-fns'
import { countryMasters } from 'src/utilities/masters'

export const today = new Date()
export const tomorrow = addDays(today, 1)
export const maxDOB = new Date(
    tomorrow.setFullYear(tomorrow.getFullYear() - 18)
)

export const GenderMap = {
    f: 'female',
    m: 'male',
    t: 'transgender',
}

export const ReverseGenderMap = {
    female: 'f',
    male: 'm',
    transgender: 't',
}

export const CustomAddressCountryMasters = countryMasters.map((country) => {
    if (country.label === 'India') {
        return {
            ...country,
            value: 'India',
        }
    }
    return country
})
