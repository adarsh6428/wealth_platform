import { differenceInYears, format } from 'date-fns'
import { useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import { useCustomerContext, useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { IGenerateBI } from '../generateBI.type'

const formatValuesForRiders = (
    values: Record<string, string>
): Record<string, string> => {
    const formattedValues = Object.entries(values).reduce(
        (acc, [key, value]) => {
            if (key.startsWith('@RD_ID_')) {
                return {
                    ...acc,
                    [key]: value ? Number(key?.replace('@RD_ID_', '')) : 0,
                }
            }
            return { ...acc, [key]: value }
        },
        {}
    )
    return formattedValues
}

export const useGenerateBI = (form: UseFormReturn) => {
    const [generatedBI, setGeneratedBI] = useState<IGenerateBI>()
    const [generateBIError, setGenerateBIError] = useState<string[]>([])
    const { customerData } = useCustomerContext()
    const { setQuotationId } = useCustomerStore()
    const { loggedInData: userLoggedInData } = useLoginStore()

    const { productId } = useParams()

    const GetBIParams = () => {
        const { getValues } = form
        const values = formatValuesForRiders(getValues())

        let customerBIParams: Record<string, string> = {}
        if (customerData) {
            const ageOfCustomer = differenceInYears(
                new Date(),
                new Date(customerData?.dob)
            )
            customerBIParams = {
                '@CUSTOMER_ID': customerData.customerId,
                // LI_SALUTATION: customerData.title,
                // hardcoded
                '@NSAP_FLAG': '0',
                // PR_OPTION_1: '2',
                // ----
                '@LI_FNAME': customerData.firstName,
                '@LI_MNAME': customerData.middleName || '',
                '@LI_LNAME': customerData.lastName,
                '@LI_ENTRY_AGE': ageOfCustomer.toString(),
                '@LI_DOB': format(new Date(customerData.dob), 'dd MMM yyyy'),
                '@LI_GENDER': customerData.gender.toUpperCase() ?? 'NA',
                '@LI_STATE': '-1',
                '@AGE_PROOF': '-1',
                '@COUNTRY': '-1',
                '@BANK_NAME': '-1',
                '@OCCUPATION': customerData.occupation ?? '',
                // LI_SMOKE: customerData.smokingStatus ? '0' : '1',
                '@LI_MOBILENO': customerData.mobileNo,
                // Pincode:
                //     customerData.customerAddresses.find(
                //         ({ addressType }) => addressType === 'Permanent'
                //     )?.pinCode ?? 'NA',
            }
        }

        const staticFieldsBIParams: Record<string, string> = {
            '@PR_ID': productId ?? '',
            '@PR_PT': values['@PR_PT'] || '0',
            '@PR_PPT': values['@PR_PPT'] || '0',
            '@INPUT_MODE': values['@INPUT_MODE'] || '0',
            '@PR_SA': values['@PR_SA'] || values.txtSA || '0',
            '@PR_MI': values['@PR_MI'] || '0',
            '@PR_ModalPrem': values['@PR_MODALPREM'] || values.txtMP || '',
            '@PR_SAMF': values['@PR_SAMF'] || '0',
            '@PR_ANNPREM': values['@PR_ANNPREM'] || '',
            '@DISPLAY_PR_PT': values['@PR_PT'] || 'NA',
            '@DISPLAY_PR_PPT': values['@PR_PPT'] || 'NA',
            // '@PR_OPTION_1': values['@PR_OPTION_0'].toString() || '',

            // DISPLAY_INPUT_MODE: values.dynInput_Mode || 'NA',
        }

        const agentParamsRecord: Record<string, Nullable<string>> = {
            '@AGENT_ID': userLoggedInData?.userid ?? null,
        }

        const requiredObj = {
            ...agentParamsRecord,
            ...customerBIParams,
            ...values,
            ...staticFieldsBIParams,
        }
        delete requiredObj['@PR_MODALPREM']
        // delete requiredObj['@PR_OPTION_0']
        const requiredArray = Object.entries(requiredObj)
            ?.map(([key, value]) => {
                if (key === 'ddlFundStrategy') {
                    return {
                        key: '@FUNDSTRATEGYID',
                        value: value?.toString() ?? '',
                    }
                }
                if (key.startsWith('RD_ID_')) return null
                if (key.startsWith('@RD_')) {
                    if (!value) return null
                }
                return {
                    key,
                    value: value?.toString() ?? '',
                }
            })
            .filter((item) => item !== null)
        return requiredArray ?? []
        const dynamicControlBIObj = Object.entries(values)
            .filter(
                ([key]) =>
                    key.startsWith('dyn') && !key.includes('dynInput_Mode')
            )
            .reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [key.slice(3)]: value?.toString(),
                }),
                {} as Record<string, string>
            )
        console.log({ dynamicControlBIObj })
        const dynamicOptionsBIObj = Object.entries(values)
            .filter(([key, value]) => key.startsWith('ddlOpt') && value != null)
            .reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [`PR_OPTION_${
                        1 +
                        (Number.isNaN(Number(key.slice(6) ?? 0))
                            ? 0
                            : Number(key.slice(6) ?? 0))
                    }`]: value?.toString() ?? '',
                }),
                {} as Record<string, string>
            )

        const ridersBIObj = Object.entries(values)
            .filter(
                ([key, value]) =>
                    (key.startsWith('RD') || key.startsWith('rSA')) &&
                    value != null
            )
            .reduce(
                (acc, [key, value]) => {
                    if (key.startsWith('RD_ID_')) {
                        return {
                            ...acc,
                            [`${key}`]: value ? key.slice(6) : '',
                        }
                    }
                    const keyName = key.startsWith('rSA')
                        ? `RD_SA_${key.slice(3)}`
                        : `${key}`
                    return {
                        ...acc,
                        [keyName]: value?.toString(),
                    }
                },
                {} as Record<string, string>
            )
        let fundBIObj = {}
        if (values?.funds) {
            const { funds } = values
            fundBIObj = Object.entries(funds).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [key]: value,
                }),
                {}
            )
        }

        const BIParamsObj: Record<string, string> = {
            ...customerBIParams,
            ...staticFieldsBIParams,
            ...dynamicControlBIObj,
            ...dynamicOptionsBIObj,
            ...fundBIObj,
            ...ridersBIObj,
        }

        // const FundStrategyBIArray = Object.entries(values) // TODO: FundStrategyBIArray

        const BIParamsArray = Object.entries(BIParamsObj).map(
            ([key, value]) => ({
                key: `@${key}`,
                value,
            })
        )

        return BIParamsArray
    }

    const postGenerateBI = useMutation(
        ['postGenerateBI'],
        () => authAxios.post(getApiUrl('postGenerateBI'), GetBIParams()),
        {
            onSuccess: (res) => {
                const { response }: { response: IGenerateBI } = res.data
                setGeneratedBI(response)
                if (response.status === 'Success') {
                    setQuotationId(response.quotationId)
                    setGenerateBIError([])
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
                    setGenerateBIError(errMsgs)
                    return
                }
                if (message) {
                    setGenerateBIError([message])
                }
            },
            onError: (error) => {
                console.log(error)
            },
        }
    )
    return { postGenerateBI, generatedBI, generateBIError }
}
