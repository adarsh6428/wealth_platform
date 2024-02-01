import { useMutation } from 'react-query'
import { useFlutterLoopBack } from 'src/hooks/useFlutterLoopBack'
import { authAxios, getApiUrl } from 'src/http'
import { useMFSetupFormContext } from 'src/providers'
import { isWebUrl } from 'src/utilities'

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
        const params = new URL(url ?? '')?.searchParams
        const status = params?.get('STATUS') ?? ''

        // comment if bse failing
        if (status === 'SUCCESS') {
            postClientAuth.mutate({ status: 'Y' })
            return
        }
        clientAuthMutation.mutate(undefined, {
            onSuccess: (res) => {
                if (isWebUrl(res.data.response)) return

                getBseClientDetails?.refetch()
                toggleIsSetupStatusOpen(true)
            },
        })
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
                console.log({ res })
            },
            onError: (err) => {
                console.log(err)
                // TODO: this is for testing purpose only
                // postClientAuth.mutate({ status: 'Y' })
            },
        }
    )

    return {
        clientAuthMutation,
        getBseClientDetails,
        handleExternalSiteRedirect,
    }
}
