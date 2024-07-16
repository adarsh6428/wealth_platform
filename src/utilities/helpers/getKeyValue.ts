import { IKeyValue } from '../types'

export const getKeyValue = (obj: IKeyValue[], key: string) =>
    obj.find((item) => item.key === key)?.value
