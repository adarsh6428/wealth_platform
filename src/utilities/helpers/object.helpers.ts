const handler = {
    set(target: { [x: string]: unknown }, property: string, value: unknown) {
        if (!(property in target)) {
            console.trace(
                `Property '${property}' has been added with value: ${value}`
            )
        } else {
            console.trace(
                `Property '${property}' has been changed to: ${value}`
            )
        }
        // eslint-disable-next-line no-param-reassign
        target[property] = value
        return true
    },
    deleteProperty(target: { [x: string]: unknown }, property: string) {
        if (property in target) {
            console.trace(`Property '${property}' has been removed`)
            // eslint-disable-next-line no-param-reassign
            delete target[property]
            return true
        }
        return false
    },
}

export const addMutationTracker = (
    obj: Record<string, unknown>,
    deep = false
) => {
    if (deep) return new Proxy(obj, handler)
    Object.keys(obj).forEach((key) => {
        if (typeof obj[key] === 'object') {
            // eslint-disable-next-line no-param-reassign
            obj[key] = addMutationTracker(
                obj[key] as Record<string, unknown>,
                true
            )
        }
    })

    return new Proxy(obj, handler)
}

// * generic mutation tracker  : can be used for tracking any changes in an object
