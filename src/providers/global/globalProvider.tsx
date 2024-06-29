import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
    ConfirmationDialog,
    DocumentPreviewDialog,
    IConfirmationDialogProps,
    IDocumentDialogProps,
} from 'src/components'
import { BackdropLoader } from 'src/components/loaders'
import { GlobalContext, IGlobalContext } from './context'

const initialConfirmationModalState: Omit<IConfirmationDialogProps, 'onClose'> =
    {
        title: 'Are you sure you want to continue?',
        open: false,
        onConfirm: () => {},
        cancelText: 'Cancel',
        confirmText: 'Confirm',
        buttonProps: {
            confirmation: {
                variant: 'darkOutlined',
                color: 'primary',
                sx: {
                    fontSize: '0.875rem',
                },
            },
            cancel: {
                variant: 'contained',
                color: 'info',
                sx: {
                    fontSize: '0.875rem',
                },
            },
        },
        typographyProps: {
            title: {
                variant: 'h5',
            },
            description: {
                variant: 'body2',
            },
        },
    }

const initialDocumentDialogState: Omit<IDocumentDialogProps, 'onClose'> = {
    open: false,
    files: [],
}
declare global {
    interface Window {
        goBack: () => void

        onBackToApp?: (res: string) => void
        flutter_inappwebview?: {
            postMessage: (message: string) => void
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            callHandler: any
        }
        updateLastestFirebaseToken?: (res: string) => void
    }
}

export const GlobalProvider: FC<PropsWithChildren> = ({ children }) => {
    // useSession()
    const navigate = useNavigate()
    const location = useLocation()
    const [ConfirmationDialogProps, setConfirmationDialogProps] = useState<
        Omit<IConfirmationDialogProps, 'onClose'>
    >(initialConfirmationModalState)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [location.pathname])

    const [showBackDrop, setShowBackDrop] = useState(false)

    const [documentDialogPreviewProps, setDocumentDialogPreviewProps] =
        useState<Omit<IDocumentDialogProps, 'onClose'>>(
            initialDocumentDialogState
        )

    const setShowFullScreenLoader = useCallback((show: boolean) => {
        setShowBackDrop(show)
    }, [])

    const confirmBeforeAction: IGlobalContext['confirmBeforeAction'] =
        useCallback((onConfirm, options) => {
            setConfirmationDialogProps({
                ...initialConfirmationModalState,
                open: true,
                onConfirm,
                ...options,
            })
        }, [])

    useEffect(() => {
        if (window.onBackToApp) return
        window.onBackToApp = () => {}
    }, [])

    useEffect(() => {
        window.goBack = (NotQuit = true) => {
            navigate(-1)

            return NotQuit
        }
    }, [location.key, navigate])

    const openFilePreview: IGlobalContext['openFilePreview'] = useCallback(
        (options) => {
            setDocumentDialogPreviewProps((prev) => ({
                ...prev,
                ...options,
                open: true,
            }))
        },
        []
    )

    const onClose = useCallback(() => {
        setConfirmationDialogProps((prev) => ({
            ...prev,
            open: false,
        }))
    }, [])
    const onDocumentDialogClose = useCallback(() => {
        setDocumentDialogPreviewProps((prev) => ({
            ...prev,
            open: false,
        }))
    }, [])
    const value: IGlobalContext = useMemo(
        () => ({
            confirmBeforeAction,
            openFilePreview,
            setShowFullScreenLoader,
        }),
        [confirmBeforeAction, openFilePreview, setShowFullScreenLoader]
    )

    return (
        <GlobalContext.Provider value={value}>
            {children}
            <ConfirmationDialog
                {...ConfirmationDialogProps}
                onClose={onClose}
            />
            <DocumentPreviewDialog
                {...documentDialogPreviewProps}
                onClose={onDocumentDialogClose}
            />
            <BackdropLoader open={showBackDrop} />
        </GlobalContext.Provider>
    )
}
