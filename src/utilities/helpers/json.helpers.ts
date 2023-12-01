import { isNumString } from './numbers.helpers'

export type JSONValue =
    | string
    | number
    | boolean
    | { [x: string]: JSONValue }
    | Array<JSONValue>

export const parseNestedJson = (jsonString: unknown): unknown => {
    if (typeof jsonString === 'string') {
        if (isNumString(jsonString)) {
            return jsonString
        }
        try {
            return parseNestedJson(JSON.parse(jsonString))
        } catch (err) {
            return jsonString
        }
    } else if (Array.isArray(jsonString)) {
        return jsonString?.map((val) => parseNestedJson(val))
    } else if (typeof jsonString === 'object' && jsonString !== null) {
        return Object.entries(jsonString).reduce((obj, [key, val]) => {
            const newObj: JSONValue = obj
            newObj[key] = isNumString(val as string)
                ? val
                : parseNestedJson(val)
            return newObj
        }, {})
    } else {
        return jsonString
    }
}
