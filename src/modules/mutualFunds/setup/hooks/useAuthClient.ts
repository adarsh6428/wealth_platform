import { useMutation } from 'react-query'
import { useFlutterLoopBack } from 'src/hooks/useFlutterLoopBack'
import { authAxios, getApiUrl } from 'src/http'
import { useMFSetupFormContext } from 'src/providers'

export const useAuthClient = () => {
    const { bseClientDetails, getBseClientDetails, setIsFundSetupStatusOpen } =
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
                // TODO : this below line is for testing
                getBseClientDetails?.refetch()
                setIsFundSetupStatusOpen(true)
                handleExternalSiteRedirect(res.data.response)
                console.log(res)
            },
            onError: (err) => {
                console.log(err)
            },
        }
    )

    const onLoopBack = ({ url }: { url?: string }) => {
        const params = new URL(url ?? '').searchParams
        const status = params.get('STATUS')
        if (status === 'Y') {
            postClientAuth.mutate({ status: 'Y' })
        }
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
                handleExternalSiteRedirect(res.data.response)
                console.log(res)
            },
            onError: (err) => {
                console.log(err)
                // TODO: this is for testing purpose only
                postClientAuth.mutate({ status: 'Y' })
            },
        }
    )

    return { clientAuthMutation }
}
