export const regEx = {
    pan: /^([A-Z]){3}[P]{1}([A-Z]){1}([0-9]){4}([A-Z]){1}?$/,
    aadhaar: /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/,
}
export const phoneRegex = /^[0-9]{10}$/
// export const micrCodeRegex = /^[0-9]{1,9}$/
export const indianPhoneNumberRegex = /^[6789]\d{9}$/
export const micrCodeRegex = /^(?!0+$)[0-9]{9}$/
export const aadhaarRegex = /^[2-9]{1}[0-9]{3}\\s[0-9]{4}\\s[0-9]{4}$/
export const panRegex = /^([A-Z]){3}[P]{1}([A-Z]){1}([0-9]){4}([A-Z]){1}?$/
export const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/
export const bankAccountRegex = /^(?!0+$)[0-9]{9,18}$/
export const nameRegex = /^[A-Za-z\s]*$/
export const emailRegex =
    /^([a-zA-Z][\w+-]+(?:\.\w+)?)@([\w-]+(?:\.[a-zA-Z]{2,10})+)$/
export const fullNameRegex = /^[a-zA-Z ]*$/
export const childAgeRegex = /^([1-9][0-9]{0,1})$/
export const positiveRegexNum = /^[1-9]+[0-9]*$/
export const MinTwoDigitRegex = /^([1-9]+[0-9]{2,})*$/
export const pinCodeRegex = /^(?!000000)\d{6}$/
export const numberRegex = /^[0-9]+$/
export const addressLineRegex = /^[a-zA-Z0-9 /,'._-]*$/
export const alphaNumericRegex = /[^a-zA-Z0-9]/
