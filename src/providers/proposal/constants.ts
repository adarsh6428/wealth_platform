import { ControlTypeEnum } from './types'

export const FieldTypeArray = [
    'CheckBox',
    'Date',
    'DOB',
    'Dropdown',
    'Label',
    'Mobile',
    'MultiSelDropdown',
    'Radio',
    'Text',
    'Time',
    'FileUpload',
]

export const FieldsWithRepeater = [
    ...FieldTypeArray,
    ControlTypeEnum.Repeater,
    ControlTypeEnum.RepeaterInGroup,
]
