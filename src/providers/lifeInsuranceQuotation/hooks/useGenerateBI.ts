import { differenceInYears, format } from 'date-fns'
import { useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext } from 'src/providers'
import { IGenerateBI } from '../generateBI.type'

export const useGenerateBI = (form: UseFormReturn) => {
    const [generatedBI, setGeneratedBI] = useState<IGenerateBI>()
    const [generateBIError, setGenerateBIError] = useState<string[]>([])
    const { customerData } = useCustomerContext()
    const { policyId } = useParams()
    const GetBIParams = () => {
        const { getValues } = form
        const values = getValues()

        console.log({ BIformValues: values })

        let customerBIParams: Record<string, string> = {}
        if (customerData) {
            const ageOfCustomer = differenceInYears(
                new Date(),
                new Date(customerData?.dob)
            )
            customerBIParams = {
                // LI_SALUTATION: customerData.title,
                // hardcoded
                NSAP_FLAG: '0',
                PR_OPTION_1: '2',
                // ----
                LI_FNAME: customerData.firstName,
                LI_MNAME: customerData.middleName || '',
                LI_LNAME: customerData.lastName,
                LI_ENTRY_AGE: ageOfCustomer.toString(),
                LI_DOB: format(new Date(customerData.dob), 'dd MMM yyyy'),
                LI_GENDER: customerData.gender.toUpperCase() ?? 'NA',
                LI_STATE: '-1',
                AGE_PROOF: '-1',
                COUNTRY: '-1',
                BANK_NAME: '-1',
                OCCUPATION: customerData.occupation ?? '',
                // LI_SMOKE: customerData.smokingStatus ? '0' : '1',
                LI_MOBILENO: customerData.mobileNo,
                // Pincode:
                //     customerData.customerAddresses.find(
                //         ({ addressType }) => addressType === 'Permanent'
                //     )?.pinCode ?? 'NA',
            }
        }

        const staticFieldsBIParams: Record<string, string> = {
            PR_ID: policyId ?? '',
            PR_PT: values.ddlPT || '0',
            PR_PPT: values.ddlPPT || '0',
            INPUT_MODE: values.dynInput_Mode || '0',
            PR_SA: values['@PR_SA'] || values.txtSA || '0',
            PR_MI: values.txtMI || '0',
            PR_ModalPrem: values['@PR_MODALPREM'] || values.txtMP || '',
            PR_SAMF: values.txtSAMF || '0',
            PR_ANNPREM: values.txtAP || '',
            DISPLAY_PR_PT: values.ddlPT || 'NA',
            DISPLAY_PR_PPT: values.ddlPPT || 'NA',

            // DISPLAY_INPUT_MODE: values.dynInput_Mode || 'NA',
        }
        const BIParamsObj: Record<string, string> = {
            ...customerBIParams,
            ...staticFieldsBIParams,
        }
        const dynamicControlBIArray = Object.entries(values)
            .filter(
                ([key]) =>
                    key.startsWith('dyn') && !key.includes('dynInput_Mode')
            )
            .map(([key, value]) => ({
                key: `@${key.slice(3)}`,
                value: value?.toString(),
            }))
        console.log({ dynamicControlBIArray })

        // const FundStrategyBIArray = Object.entries(values) // TODO: FundStrategyBIArray

        const dynamicOptionsBIArray = Object.entries(values)
            .filter(([key, value]) => key.startsWith('ddlOpt') && value != null)
            .map(([key, value]) => ({
                // key: `@PR_OPTION_${
                //     1 +
                //     (Number.isNaN(Number(key.slice(6) ?? 0))
                //         ? 0
                //         : Number(key.slice(6) ?? 0))
                // }`, // TODO: check this functionality
                key: `@OPTION_VALUE_${
                    1 +
                    (Number.isNaN(Number(key.slice(6) ?? 0))
                        ? 0
                        : Number(key.slice(6) ?? 0))
                }`,
                value: '', // value?.toString() ?? '',
            }))

        const ridersBI = Object.entries(values)
            .filter(
                ([key, value]) =>
                    (key.startsWith('RD') || key.startsWith('rSA')) &&
                    value != null
            )
            .map(([key, value]) => {
                if (key.startsWith('RD_ID_')) {
                    return {
                        key: `@${key}`,
                        value: value ? key.slice(6) : '',
                    }
                }
                return {
                    key: key.startsWith('rSA')
                        ? `@RD_SA_${key.slice(3)}`
                        : `@${key}`,
                    value: value?.toString(),
                }
            })

        const BIParamsArray = [
            ...Object.entries(BIParamsObj).map(([key, value]) => ({
                key: `@${key}`,
                value,
            })),
            ...dynamicControlBIArray,
            ...dynamicOptionsBIArray,
            ...ridersBI,
        ]
        return BIParamsArray
    }

    const postGenerateBI = useMutation(
        ['postGenerateBI'],
        () => authAxios.post(getApiUrl('postGenerateBI'), GetBIParams()),
        {
            onSuccess: (res) => {
                const { response }: { response: IGenerateBI } = res.data
                console.log({ response })
                setGeneratedBI(response)
                if (response.status === 'Success') {
                    return
                }
                const { message } = response
                if (response.inputValidationStatus?.length) {
                    const errMsgs = [
                        message,
                        ...response.inputValidationStatus.flatMap((status) =>
                            status.errorMessage.map(({ value }) => value)
                        ),
                    ]
                    console.log({ errMsgs })
                    setGenerateBIError(errMsgs)
                    return
                }
                if (message) {
                    setGenerateBIError([message])
                    return
                }
                setGenerateBIError([])
            },
            onError: (error) => {
                console.log(error)
            },
        }
    )
    return { postGenerateBI, generatedBI, generateBIError }
}
