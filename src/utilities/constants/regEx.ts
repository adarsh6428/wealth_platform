export const phoneRegex = /^[0-9]{10}$/
// export const micrCodeRegex = /^[0-9]{1,9}$/
export const indianPhoneNumberRegex = /^[6789]\d{9}$/
export const micrCodeRegex = /^(?!0+$)[0-9]{9}$/
export const aadhaarRegex = /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/
export const panRegex = /^([A-Z]){3}[P]{1}([A-Z]){1}(?!0{4})\d{4}([A-Z]){1}?$/
export const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/
export const bankAccountRegex = /^(?!0+$)[0-9]{9,20}$/
export const nameRegex = /^[A-Za-z\s]*$/
export const emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/
export const fullNameRegex = /^[a-zA-Z ]*$/
export const childAgeRegex = /^([1-9][0-9]{0,1})$/
export const positiveRegexNum = /^[1-9]+[0-9]*$/
export const MinTwoDigitRegex = /^([1-9]+[0-9]{2,})*$/
export const pinCodeRegex = /^(?!000000)\d{6}$/
export const numberRegex = /^[0-9]+$/
export const addressLineRegex = /^[a-zA-Z0-9 /,'._()-]*$/
export const addressInputLineRegex = /[^a-zA-Z0-9 /,'._()-]*$/
export const alphaNumericRegex = /[^a-zA-Z0-9]/
export const euinRegex = /^(?!000000)[E][0-9]{6}$/
export const arnRegex = /^(?!000000)[0-9]{6}$/
export const alphabetsRegex = /[^a-zA-Z ]/g
export const dateFormatRegex = /^\d{2}-\d{2}-\d{4}$/
export const alphabetsnospaceRegex = /[^a-zA-Z]/g
export const numericRegex = /[^0-9]/g
export const decimalRegex = /^\d*\.?\d*$/
export const getDecimalRegex = (decimalPlaces?: number) =>
    decimalPlaces != null
        ? new RegExp(`^\\d*\\.?\\d{0,${decimalPlaces}}$`)
        : decimalRegex
// Regular expression to match val.something= and capture 'something'
export const queryValChangeRegex = /val\.([a-zA-Z0-9_]+)=/g
export const bivaluesRegex = /@[^ ]*/
