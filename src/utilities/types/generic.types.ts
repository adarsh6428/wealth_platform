export type Nullable<T = unknown> = T | null
export type LabelWithValue<T = unknown> = {
    label: string
    value: T
    disabled?: boolean
}
export type Optional<T> = T | undefined
