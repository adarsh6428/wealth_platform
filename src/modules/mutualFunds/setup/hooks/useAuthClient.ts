import { useMutation } from 'react-query'
import { useFlutterLoopBack } from 'src/hooks/useFlutterLoopBack'
import { authAxios, getApiUrl } from 'src/http'
import { useMFSetupFormContext } from 'src/providers'

export const useAuthClient = () => {
    const { bseClientDetails, getBseClientDetails, toggleIsSetupStatusOpen } =
        useMFSetupFormContext()

    const postClientAuth = useMutation(
        ['postMfSetupUpdateClientAuth'],
        (values: { status: 'Y' | 'N' }) =>
            authAxios.post(getApiUrl('postMfSetupUpdateClientAuth'), {
                bseClientCode: bseClientDetails?.bseRegistrationId ?? '',
                status: values.status,
            }),

        {
            onSuccess: (res) => {
                getBseClientDetails?.refetch()
                toggleIsSetupStatusOpen(true)
            },
            onError: (err) => {
                console.log(err)
            },
        }
    )

    const onLoopBack = ({ url }: { url?: string }) => {
        const params = new URL(url ?? '').searchParams
        const status = params.get('STATUS')

        // comment if bse failing
        if (status === 'Y') {
            postClientAuth.mutate({ status: 'Y' })
            return
        }
        getBseClientDetails?.refetch()
    }
    const { handleExternalSiteRedirect } = useFlutterLoopBack(onLoopBack)
    const clientAuthMutation = useMutation(
        ['getMfSetupClientAuthentication'],
        () =>
            authAxios.get(
                getApiUrl('getMfSetupClientAuthentication', {
                    bseClientCode: bseClientDetails?.bseRegistrationId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                // TODO: this if case below should not come ideally
                if (res.data.response === 'Authenticated !') {
                    getBseClientDetails?.refetch()
                    toggleIsSetupStatusOpen(true)
                    return
                }

                if (window.flutter_inappwebview) {
                    handleExternalSiteRedirect(res.data.response)
                    return
                }
                window.open(res.data.response, '_blank')
                // TODO: this is for testing purpose only in web
                // postClientAuth.mutate({ status: 'Y' })
                console.log(res)
            },
            onError: (err) => {
                console.log(err)
                // TODO: this is for testing purpose only
                // postClientAuth.mutate({ status: 'Y' })
            },
        }
    )

    return { clientAuthMutation }
}
