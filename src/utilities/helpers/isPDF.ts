export const isPDF = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase() ?? ''
    return extension === 'pdf'
}
