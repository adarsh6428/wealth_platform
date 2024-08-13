import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { useFlutterLoopBack } from 'src/hooks/useFlutterLoopBack'
import { authAxios, getApiUrl } from 'src/http'
import {
    useLoginStore,
    useMFSetupFormContext,
    useMutualFundsContext,
} from 'src/providers'
import { isWebUrl } from 'src/utilities'

export const useAuthClient = () => {
    const [searchParams] = useSearchParams()
    const { bseClientDetails, getBseClientDetails, toggleIsSetupStatusOpen } =
        useMFSetupFormContext()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const bseId =
        bseClientDetails?.bseRegistrationId || searchParams.get('bseId') || ''
    const { fundDetails } = useMutualFundsContext()
    const postClientAuth = useMutation(
        ['postMfSetupUpdateClientAuth'],
        (values: { status: 'Y' | 'N' }) =>
            authAxios.post(getApiUrl('postMfSetupUpdateClientAuth'), {
                bseClientCode:
                    bseClientDetails?.bseRegistrationId || bseId || '',
                status: values.status,
                productName: fundDetails?.fundName,
            }),
        {
            onSuccess: (res) => {
                getBseClientDetails?.refetch()
                toggleIsSetupStatusOpen(true, undefined, {
                    replace: true,
                })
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
                toggleIsSetupStatusOpen(true, undefined, {
                    replace: true,
                })
            },
        })
    }
    const { handleExternalSiteRedirect } = useFlutterLoopBack(onLoopBack)
    const clientAuthMutation = useMutation(
        ['getMfSetupClientAuthentication'],
        () =>
            authAxios.get(
                getApiUrl('getMfSetupClientAuthentication', {
                    bseClientCode:
                        bseClientDetails?.bseRegistrationId || bseId || '',
                    userId: userLoggedInData?.userid ?? '',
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
