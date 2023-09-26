import { createContext, useContext } from 'react'
import { IConfirmationDialogProps } from 'src/components'

export interface IGlobalContext {
    confirmBeforeAction: (
        callbackFunc: IConfirmationDialogProps['onConfirm'],
        options?: Partial<Omit<IConfirmationDialogProps, 'onClose'>>
    ) => void
}
export const GlobalContext = createContext<IGlobalContext>({
    confirmBeforeAction: () => {},
})
export const useGlobalContext = () => useContext(GlobalContext)
