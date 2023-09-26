import { FC, PropsWithChildren, useCallback, useMemo, useState } from 'react'
import { ConfirmationDialog, IConfirmationDialogProps } from 'src/components'
import { GlobalContext, IGlobalContext } from './context'

const initialConfirmationModalState: Omit<IConfirmationDialogProps, 'onClose'> =
    {
        title: 'Are you sure you want to continue?',
        open: false,
        onConfirm: () => {},
        cancelText: 'Cancel',
        confirmText: 'Confirm',
    }
export const GlobalProvider: FC<PropsWithChildren> = ({ children }) => {
    const [ConfirmationDialogProps, setConfirmationDialogProps] = useState<
        Omit<IConfirmationDialogProps, 'onClose'>
    >(initialConfirmationModalState)

    const confirmBeforeAction: IGlobalContext['confirmBeforeAction'] =
        useCallback((onConfirm, options) => {
            setConfirmationDialogProps({
                ...initialConfirmationModalState,
                open: true,
                onConfirm,
                ...options,
            })
        }, [])

    const onClose = useCallback(() => {
        setConfirmationDialogProps((prev) => ({
            ...prev,
            open: false,
        }))
    }, [])
    const value: IGlobalContext = useMemo(
        () => ({
            confirmBeforeAction,
        }),
        [confirmBeforeAction]
    )

    return (
        <GlobalContext.Provider value={value}>
            {children}
            <ConfirmationDialog
                {...ConfirmationDialogProps}
                onClose={onClose}
            />
        </GlobalContext.Provider>
    )
}
