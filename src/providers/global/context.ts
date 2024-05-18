import { createContext, useContext } from 'react'
import { IConfirmationDialogProps, IDocumentDialogProps } from 'src/components'

export interface IGlobalContext {
    confirmBeforeAction: (
        callbackFunc: IConfirmationDialogProps['onConfirm'],
        options?: Partial<Omit<IConfirmationDialogProps, 'onClose'>>
    ) => void
    openFilePreview: (
        options?: Partial<Omit<IDocumentDialogProps, 'onClose' | 'open'>>
    ) => void
    setShowFullScreenLoader: (show: boolean) => void
}
export const GlobalContext = createContext<IGlobalContext>({
    confirmBeforeAction: () => {},
    openFilePreview: () => {},
    setShowFullScreenLoader: () => {},
})
export const useGlobalContext = () => useContext(GlobalContext)
