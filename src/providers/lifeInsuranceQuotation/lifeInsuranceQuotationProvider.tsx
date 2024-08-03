import axios, { AxiosError, AxiosResponse } from 'axios'
import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from 'react-query'
import { Outlet, useParams, useSearchParams } from 'react-router-dom'
import { PLACEHOLDER_VALUE } from 'src/components'
import { authAxios, getApiUrl } from 'src/http'
import { IProdInput } from 'src/modules/lifeInsurance'
import { Input, InputValue, LabelWithValue, Nullable } from 'src/utilities'
import { useLifePolicyContext } from '../lifeInsurancePolicy'
import {
    EInsuranceSteps,
    ILifeInsuranceContext,
    LifeInsuranceQuotationContext,
} from './context'
import {
    useGenerateBI,
    useLoadChannel,
    useLoadDynamicField,
    useLoadFundStrategy,
    useLoadFundValue,
    useLoadOptions,
    useShowRiders,
} from './hooks'
import { useLoadReverseCalc } from './hooks/useLoadReverseCalc'
import { useLoadSequencingFields } from './hooks/useLoadSequencingFields'
import { IGenericInsuranceField } from './types'

export const LifeInsuranceQuotationProvider: FC<PropsWithChildren> = () => {
    const { productId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()
    const quotationId = searchParams.get('quotationId')
    const { selectedProduct } = useLifePolicyContext()
    const form = useForm<Record<string, string | number | boolean>>({
        defaultValues: {
            '@INPUT_MODE': '',
        },
    })
    const [activeStep, setActiveStep] = useState(EInsuranceSteps.planDetails)
    const [openPremiumBreakDialog, setOpenPremiumBreakDialog] = useState(false)
    const [policyTermOptions, setPolicyTermOptions] = useState<
        LabelWithValue<string>[]
    >([])
    const [premiumPaymentTermOptions, setPremiumPaymentTermOptions] = useState<
        LabelWithValue<string>[]
    >([])
    const [modeListOptions, setModeListOptions] = useState<
        LabelWithValue<number>[]
    >([])

    const showSummary = searchParams.get('showSummary') === 'true'
    const handleShowSummary = useCallback(
        (val: boolean) => {
            searchParams.set('showSummary', val.toString())
            setSearchParams(searchParams)
        },
        [searchParams, setSearchParams]
    )

    const [planInitialValues, setPlanInitialValues] =
        useState<Nullable<InputValue>>(null)

    const mainProduct: Input | undefined = useMemo(() => {
        if (!planInitialValues) return
        return {
            Key: planInitialValues?.ProductMaster?.ProductId ?? 0,
            Value: planInitialValues,
        }
    }, [planInitialValues])

    const { data: quotationDetails } = useQuery(
        ['getQuotationData', quotationId],
        () =>
            authAxios.get(
                getApiUrl('getAllBIValuesByQuotationId', {
                    quotationId: quotationId ?? '',
                })
            ),
        {
            select: (data) => data.data.response,
            enabled: !!quotationId,
        }
    )

    const fetchRDInput = useCallback(
        async (
            RiderIDs: number[],
            Pramas: {
                key: string
                value: string
            }[]
        ) => {
            try {
                const requestData = {
                    RiderIds: JSON.stringify(RiderIDs),
                    Param: JSON.stringify(Pramas),
                }
                const response = await axios.post(
                    'Input1.aspx/RDInputPT',
                    requestData
                )
                const result = response.data.d
                return result as {
                    Key: string
                    Value: number
                }[]
            } catch (error) {
                console.error('Error Loading Data', error)
                return []
            }
        },
        []
    )

    useQuery(
        ['getLifePlanInitialValues'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getLifePlanInitialValues', {
                    productId: productId ?? '',
                    id: (0).toString(),
                })
            ),
        {
            onSuccess: (res) => {
                const data = JSON.parse(res.data.response) as InputValue
                setPlanInitialValues(data)
            },
            onError: (err: AxiosError) => {
                console.log(err)
            },
            enabled: !!productId,
        }
    )

    const masters = useMemo(
        () => [
            {
                OptionMaster: mainProduct?.Value?.OptionMaster ?? [],
                OptionLevel: mainProduct?.Value?.OptionLevel ?? [],
                PtPptMaster: mainProduct?.Value?.PtPptMasters ?? [],
                DynamicKeywordList: mainProduct?.Value?.DynamicKeywordList,
                InputOutputFields: mainProduct?.Value?.InputOutputFields,
                Modes: mainProduct?.Value?.Modes ?? [],
                Funds: mainProduct?.Value?.Funds ?? [],
                Riders: mainProduct?.Value?.Riders ?? [],
                RiderDetails: mainProduct?.Value?.RiderDetails ?? [],
                FundStrategy: mainProduct?.Value?.FundStrategy ?? [],
                ReverseCalcIO: mainProduct?.Value?.ReverseCalcIO ?? [],
                InputKeywordDependency: [],
            },
        ],
        [
            mainProduct?.Value?.DynamicKeywordList,
            mainProduct?.Value?.FundStrategy,
            mainProduct?.Value?.Funds,
            mainProduct?.Value?.InputOutputFields,
            mainProduct?.Value?.Modes,
            mainProduct?.Value?.OptionLevel,
            mainProduct?.Value?.OptionMaster,
            mainProduct?.Value?.PtPptMasters,
            mainProduct?.Value?.ReverseCalcIO,
            mainProduct?.Value?.RiderDetails,
            mainProduct?.Value?.Riders,
        ]
    )
    const PtPptMasters = masters[0].PtPptMaster

    // EnableDisable functionality

    const fields = useMemo(() => {
        // 0- hidden
        // 1- input value
        // 2- disabled
        // 3- dropdown
        const json = masters[0].InputOutputFields
        const KFD = masters[0]?.DynamicKeywordList?.Keywords.find(
            (item) => item.KeywordName === '@KFD'
        )
        const pinCode = masters[0]?.DynamicKeywordList?.Keywords.find(
            (item) => item.KeywordName === '@PINCODE'
        )
        return {
            KFD: !!KFD, // KFD - KFD related to language selection
            DivPinCode: !!pinCode, //  DivPinCode
            // annualPremium - txtAP
            txtAP: json?.AnnualPremium === 1 || json?.AnnualPremium === 2,
            // ModalPremium - txtMP
            txtMP: json?.ModalPremium === 1 || json?.ModalPremium === 2,
            txtMI: json?.MI === 1 || json?.MI === 2,
            txtSA: json?.SA === 1 || json?.SA === 2,
            ddlPR_AP: json?.AnnualPremium === 3,
            ddlPR_MP: json?.ModalPremium === 3,
            ddlPR_MI: json?.MI === 3,
            ddlPR_SA: json?.SA === 3,
            ddlPR_SAMF: json?.SAMF === 3,
            divPT: json?.PT !== 0 && json?.PT !== 2,
            divPPT: json?.PPT !== 0,
            divAP: json?.AnnualPremium !== 0 && json?.AnnualPremium !== 2,
            divMP: json?.ModalPremium !== 0 && json?.ModalPremium !== 2,
            divMI: json?.MI !== 0 && json?.MI !== 2,
            divSA: json?.SA !== 0 && json?.SA !== 2,
            divSAMF: json?.SAMF !== 0 && json?.SAMF !== 2,
            ddlPT: json?.PT === 1 || json?.PT === 3, // Policy Term select
            ddlPPT: json?.PPT === 1 || json?.PPT === 3, // Premium Payment Term select
            txtPT: json?.PT === 2, // input related to Policy Term
            txtPPT: json?.PPT === 2, // input related to Premium Payment Term
        }
    }, [masters])

    const getSelectedOptionValue = useCallback(
        (field: string) => form.getValues(field),
        [form]
    )

    const { ptSeq, pptSeq, optionSeq } = useMemo(() => {
        const findFieldSequence = (fieldType: string) => {
            const fieldsSequence = mainProduct?.Value.FieldsSequence
            const sequenceNo =
                fieldsSequence?.reduce(
                    (acc, item) =>
                        item.FieldType.toUpperCase() === `${fieldType}`
                            ? Math.min(acc, item.SequenceNo)
                            : acc,
                    999
                ) ?? 999
            return sequenceNo
        }
        const optionSeq = findFieldSequence('OPTION')
        const ptSeq = findFieldSequence('PT')
        const pptSeq = findFieldSequence('PPT')
        return { ptSeq, pptSeq, optionSeq }
    }, [mainProduct?.Value.FieldsSequence])

    const GetPTList = useCallback(
        (id = 0) => {
            if (fields.txtPPT) return
            const fieldsSequence = mainProduct?.Value.FieldsSequence ?? []

            // Filtering Options Selected before PT
            const optionsBeforePT = fieldsSequence
                ?.filter(
                    (field) =>
                        field.SequenceNo < ptSeq &&
                        field.FieldType.toUpperCase() === 'OPTION'
                )
                .map(({ FieldId }) => {
                    const fieldId = Number(FieldId) - 1
                    return {
                        key: fieldId,
                        value: getSelectedOptionValue(`${fieldId}`),
                        // value: $('#ddlOpt' + fieldId + ' option:selected').val(), // get the value of selected option
                    }
                })
            const optList = optionsBeforePT.map(({ value }) => value)

            const PtPptMaster = masters[0]?.PtPptMaster?.filter(
                ({ PTDisplay }) => PTDisplay !== '999'
            )

            const PPTvalue = form.getValues('PPT')
            const PPTselected =
                PPTvalue === undefined || PPTvalue === '-1' ? 0 : PPTvalue

            // Code in jquery is updating json with PtPptMaster again and again unnecessarily

            // Filtering uniquevalues from ptpptmaster
            let json = PtPptMaster?.map((a) => [a.PTFormula, a.PTDisplay])
                .filter((value, index, self) => {
                    for (let idx = 0; idx < self.length; idx += 1) {
                        if (
                            value[0] === self[idx][0] &&
                            value[1] === self[idx][1]
                        ) {
                            if (idx === index) return true
                            return false
                        }
                    }
                    return false
                })
                .sort((x, y) => {
                    const a = Number(x[0])
                    const b = Number(y[0])
                    if (Number.isNaN(a) || Number.isNaN(b)) {
                        return a > b ? 1 : -1
                    }
                    return a - b
                })
            // Filtering PTList for Aajeevan
            if (productId && ['14005', '12077'].includes(productId)) {
                json = json?.filter((el) => el[1] !== 'Whole Life')
            }

            setPolicyTermOptions(
                json?.map(([value, label]) => ({
                    label,
                    value,
                })) ?? []
            )

            // Now json contains the label and value for select option of policy term to use -- return json

            // logic to set helper text for policy term, if not fount then premium payment term
            // const ptHelpText = masters[0].DynamicKeywordList?.Keywords.find(
            //     ({ KeywordName }) => KeywordName === '@PR_PT'
            // ).HelpText
            // const pptHelpText = masters[0].DynamicKeywordList?.Keywords.find(
            //     ({ KeywordName }) => KeywordName === '@PR_PPT'
            // ).HelpText
        },
        [
            fields.txtPPT,
            form,
            getSelectedOptionValue,
            mainProduct?.Value.FieldsSequence,
            masters,
            productId,
            ptSeq,
        ]
    )

    const GetRDPPTList = useCallback((RDId: string, id: number) => {
        // if RDPPT_RDId is hidden then return
        // uncomment this function once riderMaster is created
        // const json = riderMaster[RDId].d.PtPptMasters.filter(
        //         (j) =>
        //             j.PTFormula === id ||
        //             ((j.PTFormula === null || j.PTFormula === '') && id === 0)
        //     )
        //     .map((a) => [a.PPTFormula, a.PPTDisplay])
        //     .filter(
        //         (value, index, self) =>
        //             self.findIndex(
        //                 (item) => item[0] === value[0] && item[1] === value[1]
        //             ) === index
        //     )
        //     .sort((a, b) => {
        //         if (isNaN(a[0]) || isNaN(b[0])) {
        //             return a[0] > b[0] ? 1 : -1
        //         }
        //         return a[0] - b[0]
        //     })
    }, [])

    const GetRDInputPT = useCallback(async () => {
        const PT = fields.txtPT
            ? form.getValues('txtPT')
            : form.getValues('@PR_PT') ?? 0
        if (
            PT === '' ||
            PT === '0' ||
            PT === '-1' ||
            !form.getValues('txtAge')
        ) {
            return
        }
        const riderDetails = masters[0].RiderDetails
        const RiderIDs = riderDetails
            ?.filter(
                ({ ProductId }) => true
                // TODO: insufficient data PTInput & PPTInput not available
                // PTInput === '2' &&
                // PPTInput === '1' &&
                // `RDPPT_${ProductId}` field display == block
            )
            .map(({ ProductId }) => ProductId)
        if (RiderIDs.length === 0) {
            return
        }
        const Params = [
            { key: '@PR_ID', value: String(productId) },
            { key: '@PR_PT', value: String(PT) },
            {
                key: '@LI_ENTRY_AGE',
                value: String(form.getValues('txtAge')),
            },
        ]
        // ajax POST api call for 'Input1.aspx/RDInputPT' using rider Id and params
        const result = await fetchRDInput(RiderIDs, Params)

        if (!result || !result?.length) return

        result.forEach(({ Key, Value }) => {
            // using response data to call GetRDPPTList function to set dropdown options
            GetRDPPTList(Key, Value)
        })
    }, [GetRDPPTList, fetchRDInput, fields.txtPT, form, masters, productId])

    const GetModeOnPPT = useCallback(() => {
        const FieldsSequence = mainProduct?.Value.FieldsSequence
        // eslint-disable-next-line no-nested-ternary
        const PT = !fields.txtPT
            ? !fields.ddlPT
                ? 0
                : form.getValues('@PR_PT')
            : form.getValues('txtPT')
        // eslint-disable-next-line no-nested-ternary
        const PPT = !fields.txtPPT
            ? !fields.ddlPPT
                ? 0
                : form.getValues('@PR_PPT')
            : form.getValues('txtPPT')

        const json = masters[0].Modes

        if (PT === 1 || PPT === 1) {
            const options = json
                .filter(({ ModeId }) => json.length === 1 || ModeId === 5)
                .map(({ ModeId, ModeName }) => ({
                    value: ModeId,
                    label: ModeName,
                }))
            setModeListOptions(options)
        } else {
            const options = json
                .filter(({ ModeId }) => json.length === 1 || ModeId !== 5)
                .map(({ ModeId, ModeName }) => ({
                    value: ModeId,
                    label: ModeName,
                }))
            setModeListOptions(options)
        }

        if (FieldsSequence?.length) {
            // const DefaultValue = LoadDefaultData('Mode', null, 'dropdown')
            // if (DefaultValue !== 'ITS NOT FOUND')
            // $('#dynInput_Mode').val(DefaultValue).trigger('change')
        }

        // $(dlProd).find('button:eq(0)').addClass('activeModeBtn')
    }, [
        fields.ddlPPT,
        fields.ddlPT,
        fields.txtPPT,
        fields.txtPT,
        form,
        mainProduct?.Value.FieldsSequence,
        masters,
    ])

    const GetPPTList = useCallback(
        (id: number) => {
            GetRDInputPT()
            if (!fields.ddlPPT) {
                // OptionOnPtPPt()
                GetModeOnPPT()
                return
            }
            const optionsBeforePPT =
                mainProduct?.Value?.FieldsSequence?.filter(
                    ({ FieldType, SequenceNo }) =>
                        SequenceNo < pptSeq && FieldType === 'OPTION'
                )
                    .map(({ FieldId }) => {
                        const fieldId = Number(FieldId) - 1
                        return {
                            key: fieldId,
                            value: getSelectedOptionValue(`${fieldId}`),
                        }
                    })
                    .filter(({ value }) => value !== undefined) ?? []

            const optList = optionsBeforePPT.map(({ value }) => value)
            const ptValue = form.getValues('@PR_PT')
            const PTselected =
                ptValue === undefined || ptValue === '-1' ? 0 : ptValue
            let json =
                masters[0]?.PtPptMaster?.filter(
                    ({ PTDisplay, PTFormula, OptionId }) =>
                        PTDisplay !== '999' &&
                        // Filtering JSON with PT
                        (PTFormula === PTselected ||
                            PTFormula === null ||
                            PTFormula === '' ||
                            PTselected === 0) &&
                        // Filtering JSON with option selected
                        (!optList.includes(String(OptionId)) ||
                            OptionId == null ||
                            optList === undefined ||
                            optList.length === 0) &&
                        // Filtering uniquevalues from ptpptmaster
                        (PTFormula === String(id) ||
                            ((PTFormula === null || PTFormula === '') &&
                                id === 0))
                )
                    .map((a) => [a.PPTFormula, a.PPTDisplay])
                    .filter((value, index, self) => {
                        for (let idx = 0; idx < self.length; idx += 1) {
                            if (
                                value[0] === self[idx][0] &&
                                value[1] === self[idx][1]
                            ) {
                                if (idx === index) return true
                                return false
                            }
                        }
                        return false
                    })
                    .sort((x, y) => {
                        const a = Number(x[0])
                        const b = Number(y[0])
                        if (Number.isNaN(a) || Number.isNaN(b)) {
                            return a > b ? 1 : -1
                        }
                        return a - b
                    }) ?? []
            // Filtering PTList for WealthUltima
            // Check if the productId is '40009'
            if (productId === '40009') {
                // Get the values of option1, option2, Age, and PT from the form
                const option1 = form.getValues('@PR_OPTION_0')
                const option2 = form.getValues('@PR_OPTION_1')
                const Age = Number(form.getValues('#txtAge'))
                const PT = Number(form.getValues('@PR_PT'))

                // Apply different filters to the 'json' array based on the values of option1 and option2
                if (option1 === 2 && option2 === 3) {
                    // Filter the 'json' array to include only elements where the first value is less than or equal to 30 - Age
                    json = json.filter((el) => Number(el[0]) <= 30 - Age)
                } else if (option1 === 2 && option2 === 4) {
                    // Filter the 'json' array to include only elements where the first value is less than or equal to 30 or equal to PT
                    json = json.filter(
                        (el) => Number(el[0]) <= 30 || Number(el[0]) === PT
                    )
                } else if (option1 === 1 && option2 === 4) {
                    // Check if PT is greater than 30
                    if (PT > 30) {
                        // Filter the 'json' array to include only elements where the first value is less than or equal to 30 or equal to PT
                        json = json.filter(
                            (el) => Number(el[0]) <= 30 || Number(el[0]) === PT
                        )
                    } else {
                        // Filter the 'json' array to include only elements where the first value is less than or equal to PT
                        json = json.filter((el) => Number(el[0]) <= Number(PT))
                    }
                } else if (PT > 30) {
                    // Filter the 'json' array to include only elements where the first value is less than or equal to 30 - Age
                    json = json.filter((el) => Number(el[0]) <= 30 - Age)
                } else {
                    // Calculate the maximum PPT based on PT and 30 - Age
                    const maxPPT = PT > 30 - Age ? 30 - Age : PT
                    // Filter the 'json' array to include only elements where the first value is less than or equal to the maximum PPT
                    json = json.filter((el) => Number(el[0]) <= Number(maxPPT))
                }
            }
            if (json.length === 1 && json[0][1]) {
                form.setValue('@PR_PPT', json[0][1])
            }
            setPremiumPaymentTermOptions(
                json.map(([value, label]) => ({
                    label,
                    value,
                }))
            )
        },
        [
            GetModeOnPPT,
            GetRDInputPT,
            fields.ddlPPT,
            form,
            getSelectedOptionValue,
            mainProduct?.Value.FieldsSequence,
            masters,
            pptSeq,
            productId,
        ]
    )
    // Enable Disable Field and also handles PT and PPT
    const EnableDisable = useCallback(() => {
        if (mainProduct?.Value.FieldsSequence?.length) {
            // if (ptSeq < pptSeq && ptSeq < optionSeq) {
            GetPTList(0)
            // } else if (pptSeq < ptSeq && pptSeq < optionSeq) {
            GetPPTList(0)
            // }
        } else if (productId !== '40009') {
            const json = masters[0].InputOutputFields
            if (!json) return

            if (json.PT === 1 || json.PT === 3) GetPTList() // Get PT List
            if (json.PT === 2 && (json.PPT === 1 || json.PPT === 3)) {
                GetPPTList(0) // Get PPT List using PT Value
            }
        } else {
            GetPTList(0) // Get PT List
        }
    }, [
        GetPPTList,
        GetPTList,
        mainProduct?.Value.FieldsSequence?.length,
        masters,
        productId,
    ])

    // Get Mode List related Product
    const GetModeList = useCallback(() => {
        const json = masters[0].Modes ?? []
        const ModeList = json.map(({ ModeId, ModeName }) => ({
            label: ModeName,
            value: ModeId,
        }))
        setModeListOptions(ModeList)
    }, [masters])

    const { LoadOptionMaster, dynamicDropdowns } = useLoadOptions({
        fields,
        mainProduct,
        form,
        masters,
        pptSeq,
        ptSeq,
    })

    const ReverseCalFieldKeywordNames = useMemo(
        () => masters[0].ReverseCalcIO.map(({ Input }) => Input),
        [masters]
    )

    const dynamicKeywordList = useMemo(() => {
        if (!masters[0].DynamicKeywordList) return
        return {
            ...masters[0].DynamicKeywordList,
            Keywords: (masters[0].DynamicKeywordList?.Keywords ?? []).filter(
                ({ KeywordName }) =>
                    !ReverseCalFieldKeywordNames.includes(KeywordName)
            ),
        }
    }, [ReverseCalFieldKeywordNames, masters])

    const { LoadDynamicField, dynamicFields } = useLoadDynamicField({
        form,
        dynamicKeywordList,
        reverseCalcFields: mainProduct?.Value.ReverseCalcIO ?? [],
    })

    const { riderWithFields } = useShowRiders({
        riderDetails: masters[0].RiderDetails,
    })
    const { LoadFundValue, fundsTableData, totalFund } = useLoadFundValue({
        form,
        funds: masters[0].Funds,
    })

    const fieldsToSort = useMemo(() => {
        const policyTermField: IGenericInsuranceField = {
            options: policyTermOptions,
            id: '@PR_PT',
            label: 'Policy Term',
            onChange: (e) => {
                form.register('@PR_PT').onChange(e)
                GetPPTList(e.target.value)
                LoadOptionMaster()
            },
            fieldType: fields.txtPT ? 'text' : 'dropdown',
            disabled: !fields.ddlPT,
            hidden: !fields.divPT,
        }
        const premiumPaymentTermField: IGenericInsuranceField = {
            options: premiumPaymentTermOptions,
            id: '@PR_PPT',
            label: 'Premium Payment Term',
            onChange: (e) => {
                form.register('@PR_PPT').onChange(e)
                GetModeOnPPT()
                LoadOptionMaster()
            },
            fieldType: fields.txtPPT ? 'text' : 'dropdown',
            disabled: !fields.ddlPPT,
            hidden: !fields.divPPT,
        }
        const modeListField: IGenericInsuranceField = {
            options: modeListOptions,
            fieldType: 'radio',
            id: '@INPUT_MODE',
            label: 'Payment Mode',
        }

        const allFields = [
            policyTermField,
            premiumPaymentTermField,
            modeListField,
            ...((dynamicDropdowns as IGenericInsuranceField[]) ?? []),
            ...dynamicFields,
        ]
        return allFields
    }, [
        GetModeOnPPT,
        GetPPTList,
        LoadOptionMaster,
        dynamicDropdowns,
        dynamicFields,
        fields.ddlPPT,
        fields.ddlPT,
        fields.divPPT,
        fields.divPT,
        fields.txtPPT,
        fields.txtPT,
        form,
        modeListOptions,
        policyTermOptions,
        premiumPaymentTermOptions,
    ])

    const sequencedFields = useLoadSequencingFields({
        fieldsSequence: mainProduct?.Value.FieldsSequence ?? [],
        fieldsToSort,
    })

    const fundStrategyOptions = useLoadFundStrategy({
        fundStrategy: masters[0].FundStrategy,
    })

    const { LoadChannel } = useLoadChannel({ form })
    const reverseCalcFields = useLoadReverseCalc({
        ReverseCalcIO: masters[0].ReverseCalcIO,
        DynamicKeywordList: masters[0].DynamicKeywordList,
    })
    const { setValue, getValues, getFieldState } = form

    const prefillValuesInQuotationForm = useCallback(
        (BIValues: IProdInput[]) => {
            const values = getValues()

            const prefillFields = [
                '@CUSTOMER_ID',
                '@LI_FNAME',
                '@LI_MNAME',
                '@LI_LNAME',
                '@LI_ENTRY_AGE',
                '@LI_DOB',
                '@LI_GENDER',
                '@PROPOSER_AGE',
                '@PROPOSER_GENDER',
                '@SAMEPROPOSER',
                '@FREEZEDATE',
                ...sequencedFields.map((field) => field.id),
                ...riderWithFields
                    .map((field) => [
                        field.id,
                        ...field.fields.map((f) => f.id),
                    ])
                    .flat(),
                ...(reverseCalcFields?.map((field) => field.id) ?? []),
            ]

            prefillFields.forEach((field) => {
                const value = BIValues.find((item) => item.key === field)?.value

                if (
                    getFieldState(field) &&
                    !getFieldState(field)?.isDirty &&
                    (!values[field] || values[field] === PLACEHOLDER_VALUE)
                ) {
                    if (!value) return
                    if ((Number(value) || 0) < 0) return
                    if (field === '@PR_PT') {
                        GetPPTList(Number(value))
                        LoadOptionMaster()
                        LoadDynamicField()
                    } else if (field === '@PR_PPT') {
                        GetModeOnPPT()
                        LoadOptionMaster()
                        LoadDynamicField()
                    } else if (field.startsWith('@RD_ID_')) {
                        setValue(field, !!value.toString())
                        return
                    }

                    setValue(field, value.toString())
                }
            })
        },
        [
            GetModeOnPPT,
            GetPPTList,
            LoadDynamicField,
            LoadOptionMaster,
            getFieldState,
            getValues,
            reverseCalcFields,
            riderWithFields,
            sequencedFields,
            setValue,
        ]
    )

    useEffect(() => {
        if (form.getValues('@PR_PT') === undefined) return
        GetPPTList(Number(form.getValues('@PR_PT')) ?? 0)
    }, [GetPPTList, PtPptMasters, form])

    useEffect(() => {
        let BIValues: IProdInput[] = []

        const inputStringFromQuotationId = JSON.parse(
            quotationDetails?.quotationdetailList?.[0]?.inputstring ?? 'null'
        )

        if (inputStringFromQuotationId) {
            //* if user comes with quotationId
            BIValues = inputStringFromQuotationId
        } else if (selectedProduct) {
            //* if user comes through productRecommendation flow
            BIValues = selectedProduct.prodInputs
        }
        if (BIValues.length) prefillValuesInQuotationForm(BIValues)
    }, [
        prefillValuesInQuotationForm,
        quotationDetails?.quotationdetailList,
        selectedProduct,
    ])

    const staticFields: IGenericInsuranceField[] = useMemo(() => {
        const annualPremium = {
            ...ANNUAL_PREMIUM,
            type: fields.ddlPR_AP ? 'dropdown' : 'number',
            hidden: !fields.divAP,
        }
        const modalPremium = {
            ...MODAL_PREMIUM,
            type: fields.ddlPR_MP ? 'dropdown' : 'number',
            hidden:
                !fields.divMP ||
                ReverseCalFieldKeywordNames.includes('@PR_MODALPREM'),
        }
        const monthlyIncome = {
            ...MONTHLY_INCOME,
            type: fields.ddlPR_MI ? 'dropdown' : 'number',
            hidden: !fields.divMI,
        }
        const sumAssured = {
            ...SUM_ASSURED,
            type: fields.ddlPR_SA ? 'dropdown' : 'number',
            hidden:
                !fields.divSA || ReverseCalFieldKeywordNames.includes('@PR_SA'),
        }
        const samf = {
            ...SAMF,
            type: fields.ddlPR_SAMF ? 'dropdown' : 'number',
            hidden: !fields.divSAMF,
        }
        return [annualPremium, modalPremium, monthlyIncome, sumAssured, samf]
    }, [
        ReverseCalFieldKeywordNames,
        fields.ddlPR_AP,
        fields.ddlPR_MI,
        fields.ddlPR_MP,
        fields.ddlPR_SA,
        fields.ddlPR_SAMF,
        fields.divAP,
        fields.divMI,
        fields.divMP,
        fields.divSA,
        fields.divSAMF,
    ])

    const onQuotationFormSubmit = useCallback(() => {
        form.handleSubmit((data) => {
            console.log({ data })
        })
    }, [form])

    const { postGenerateBI, generateBIError, generatedBI } = useGenerateBI(form)

    useEffect(() => {
        if (!mainProduct) return

        EnableDisable()
        GetModeList()
        LoadOptionMaster()
        LoadDynamicField()
        LoadFundValue() // could be changed to memo instead
        // LoadQueryData() // Reads from query and prefill+disable fields. Do we need this in our app?
        LoadChannel()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mainProduct])

    const value: ILifeInsuranceContext = useMemo(
        () => ({
            postGenerateBI,
            activeStep,
            setActiveStep,
            dynamicDropdowns,
            dynamicFields,
            fundsTableData,
            totalFund,
            fundStrategyOptions,
            reverseCalcFields,
            sequencedFields,
            riderWithFields,
            staticFields,
            openPremiumBreakDialog,
            setOpenPremiumBreakDialog,
            onQuotationFormSubmit,
            generateBIError,
            generatedBI,
            productMaster: mainProduct?.Value?.ProductMaster,
            showSummary,
            handleShowSummary,
            GetModeOnPPT,
            GetPPTList,
            inputFieldsMaster: mainProduct?.Value?.InputOutputFields,
            quotationDetails,
        }),
        [
            quotationDetails,
            postGenerateBI,
            activeStep,
            dynamicDropdowns,
            dynamicFields,
            fundsTableData,
            totalFund,
            fundStrategyOptions,
            reverseCalcFields,
            sequencedFields,
            riderWithFields,
            staticFields,
            openPremiumBreakDialog,
            onQuotationFormSubmit,
            generateBIError,
            generatedBI,
            mainProduct?.Value?.ProductMaster,
            mainProduct?.Value?.InputOutputFields,
            showSummary,
            handleShowSummary,
            GetModeOnPPT,
            GetPPTList,
        ]
    )
    return (
        <LifeInsuranceQuotationContext.Provider value={value}>
            <FormProvider {...form}>
                <Outlet />
                {/* <CustomizePlanDialog /> */}
            </FormProvider>
        </LifeInsuranceQuotationContext.Provider>
    )
}

const ANNUAL_PREMIUM: IGenericInsuranceField = {
    fieldType: 'number',
    id: '@PR_ANNPREM',
    label: 'Annual Premium',
}
const MODAL_PREMIUM: IGenericInsuranceField = {
    fieldType: 'number',
    id: '@PR_MODALPREM',
    label: 'Modal Premium',
}
const MONTHLY_INCOME: IGenericInsuranceField = {
    fieldType: 'number',
    id: '@PR_MI',
    label: 'Monthly Income',
}
const SUM_ASSURED: IGenericInsuranceField = {
    fieldType: 'number',
    id: '@PR_SA',
    label: 'Sum Assured',
}
const SAMF: IGenericInsuranceField = {
    fieldType: 'number',
    id: '@PR_SAMF',
    label: 'SAMF',
}
// PT, PPT, Mode is also?
