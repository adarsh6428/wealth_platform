import { yup } from '..'

export const shareValueResolver = yup.lazy((value: Record<string, number>) => {
    if (value) {
        const newEntries = Object.keys(value).reduce(
            (acc, val) => ({
                ...acc,
                [val]: yup
                    .number()
                    .typeError('Must be greater than or equal to 1')
                    .min(1, 'Must be greater than or equal to 1'),
            }),
            {} as Record<string, yup.NumberSchema>
        )
        return yup
            .object()
            .shape(newEntries)
            .test('shareTest', 'Total share should be 100%', (value) => {
                if (!value) return false
                const totalShare = Object.values(value).reduce(
                    (acc: number, share) => acc + Number(share ?? 0),
                    0
                )
                return totalShare === 100
            })
    }
    return yup.object().shape({})
})
