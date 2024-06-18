export type Nullable<T = unknown> = T | null
export type LabelWithValue<T = unknown> = {
    label: string
    value: T
    fieldType?: string
    disabled?: boolean
}
export type Optional<T> = T | undefined
export type ArrayElement<ArrayType extends readonly unknown[]> =
    ArrayType extends readonly (infer ElementType)[] ? ElementType : never

export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>
