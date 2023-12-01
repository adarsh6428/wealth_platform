import { useCallback } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'

interface IUseLoadChannel {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: UseFormReturn<any, any, undefined>
}

export const useLoadChannel = ({ form }: IUseLoadChannel) => {
    const [searchParams] = useSearchParams()
    const channel = searchParams.get('channel')
    const SUBCID = searchParams.get('SUBCID')
    const LoadChannel = useCallback(() => {
        if (channel && channel === '6') {
            form.setValue('dynPR_CHANNEL', '6')
        }
        // TODO
        // api call to get channel for SUBCID (SUBCID is read from query) and select that channel.
    }, [channel, form])

    return { LoadChannel }
}
