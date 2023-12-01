export type TDynamicFieldType = keyof typeof mapDynamicFieldType

export const mapDynamicFieldType = {
    CHECKBOX: 'checkbox',
    TOGGLE: 'checkbox',
    RADIO: 'radio',
    DROPDOWN: 'dropdown',
    LIST: 'dropdown',
    DOB: 'dob',
    DATE: 'date',
    NUMBER: 'number',
    TEXT: 'text',
} as const
