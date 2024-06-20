import { useCallback, useMemo, useState } from 'react'
import { UseFormReturn, useWatch } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { Input, OptionLevel, OptionMaster, PtPptMaster } from 'src/utilities'
import { IDynamicDropdown } from '../types'

interface IUseLoadOptions {
    form: UseFormReturn
    fields: Record<string, boolean>
    mainProduct?: Input
    pptSeq: number
    ptSeq: number
    masters: {
        OptionMaster: OptionMaster[]
        OptionLevel: OptionLevel[]
        PtPptMaster: PtPptMaster[]
    }[]
}

export const useLoadOptions = ({
    mainProduct,
    fields,
    pptSeq,
    ptSeq,
    form,
    masters,
}: IUseLoadOptions) => {
    const [formPTValue] = useWatch({
        control: form.control,
        name: ['@PR_PT'],
    })

    const [searchParams] = useSearchParams()
    const [dynamicDropdowns, setDynamicDropdowns] =
        useState<IDynamicDropdown[]>()

    const productId = searchParams.get('planId')
    // Filter Product Option
    const FilterOptions = useCallback(
        (
            Level: number,
            ParentId: string,
            PTFormula: string,
            PPTFormula: string,
            Sender: string,
            ChangeLevel: number
        ) => {
            const lvl = Level
            const parIds = ParentId.split(',')
            let ParentSelected = false
            // let notSelectedLevels = []
            let no = lvl - 1

            const notSelectedLevels = parIds.reduce((acc: number[], parId) => {
                if (typeof parId === 'number' && parId !== -1) {
                    ParentSelected = true
                    no -= 1
                    return acc
                }
                const val = no
                no -= 1
                return [...acc, val]
            }, [])

            const record = masters[0]
            const { OptionMaster, PtPptMaster } = record

            const opList = OptionMaster.filter(
                (n) => n.OptionLevelId === lvl
            ).map((p) => p.OptionId)
            const FieldsSequence = mainProduct?.Value.FieldsSequence ?? []

            if (Sender.toLowerCase() === 'default') {
                if (FieldsSequence?.length > 0) {
                    const lvlSeq =
                        FieldsSequence.filter(
                            (p) =>
                                p.FieldType.toUpperCase() === 'OPTION' &&
                                p.FieldId === lvl.toString()
                        ).length > 0
                            ? FieldsSequence.filter(
                                  (p) =>
                                      p.FieldType.toUpperCase() === 'OPTION' &&
                                      p.FieldId === lvl.toString()
                              ).map((p) => p.SequenceNo)[0]
                            : 999
                    if (lvlSeq < ptSeq && lvlSeq < pptSeq) {
                        // it's empty here in jquery.
                    } else if (
                        PtPptMaster.filter(
                            (n, i) =>
                                n.OptionId != null &&
                                opList.filter((q) => n.OptionId === q).length >
                                    0
                        ).length > 0
                    ) {
                        return null
                    }
                } else if (
                    PtPptMaster.filter(
                        (n, i) =>
                            n.OptionId != null &&
                            opList.filter((q) => n.OptionId === q).length > 0
                    ).length > 0
                ) {
                    return null
                }

                const filt = OptionMaster.filter(
                    (n, i) => n.OptionLevelId === lvl
                )
                if (ParentSelected) {
                    const v = filt.filter(
                        (n, i) =>
                            n.OptionParent === null ||
                            parIds.filter((element) =>
                                n.OptionParent?.includes(element)
                            ).length > 0
                    )

                    const result = v.map((a) => [a.OptionId, a.OptionName])
                } else {
                    const v = filt.filter((n, i) => n.OptionParent === null)

                    const result = v.map((a) => [a.OptionId, a.OptionName])
                    return result
                }
            } else if (Sender.toLowerCase() === 'option') {
                if (
                    ParentSelected &&
                    OptionMaster.filter(
                        (n) =>
                            n.OptionLevelId === lvl &&
                            n.OptionParent !== '' &&
                            n.OptionParent !== null
                    ).length === 0
                ) {
                    return null
                }

                const Parents = OptionMaster.filter(
                    (n) =>
                        n.OptionLevelId === lvl &&
                        n.OptionParent !== '' &&
                        n.OptionParent != null
                ).map((o) => o.OptionParent)
                const CombinedParent = Parents.toString()
                const ParentList = CombinedParent.split(',')
                const ParentLevels = OptionMaster.filter((n) =>
                    ParentList.includes(n.OptionId.toString())
                )
                    .map((p) => p.OptionLevelId)
                    .filter(
                        (value, index, self) => self.indexOf(value) === index
                    )

                if (
                    ParentLevels.filter((n) => n <= ChangeLevel).length === 0 &&
                    ParentLevels.filter((n) => notSelectedLevels.includes(n))
                        .length === 0
                )
                    return null

                if (
                    (PTFormula === '0' || PTFormula === 'null') &&
                    (PPTFormula === '0' || PPTFormula === 'null')
                ) {
                    if (
                        PtPptMaster.filter(
                            (n) =>
                                n.OptionId != null &&
                                opList.filter((p) => p === n.OptionId).length >
                                    0
                        )
                    ) {
                        return null
                    }

                    const filt = OptionMaster.filter(
                        (n) => n.OptionLevelId === lvl
                    )
                    const v = filt.filter(
                        (n, i) =>
                            n.OptionParent === null ||
                            parIds.filter((element) =>
                                n.OptionParent?.split(',').includes(element)
                            ).length > 0
                    )

                    const result = v.map((a) => [a.OptionId, a.OptionName])
                    return result
                    // returns from function so no need of 'else' after this 'if'
                }

                if (
                    PtPptMaster.filter(
                        (n) =>
                            n.OptionId != null &&
                            opList.filter((p) => p === n.OptionId).length > 0
                    ).length > 0
                ) {
                    const opt1 = PtPptMaster.filter(
                        (n) =>
                            (n.PTFormula === PTFormula ||
                                n.PTFormula === null ||
                                n.PTFormula === '0') &&
                            (n.PPTFormula === PPTFormula ||
                                n.PPTFormula === null ||
                                n.PPTFormula === '0')
                    )
                        .map((p) => p.OptionId)
                        .filter(
                            (value, index, self) =>
                                self.indexOf(value) === index
                        )
                    const opt2 = opt1.filter((n) => n != null)

                    if (opt1.filter((n) => n == null).length > 0) {
                        const filt = OptionMaster.filter(
                            (n) => n.OptionLevelId === lvl
                        )
                        const v = filt.filter(
                            (n, i) =>
                                n.OptionParent === null ||
                                parIds.filter((element) =>
                                    n.OptionParent?.split(',').includes(element)
                                ).length > 0
                        )

                        const result = v.map((a) => [a.OptionId, a.OptionName])
                        return result
                        // returns from function so no need of 'else' after this 'if'
                    }
                    const filt = OptionMaster.filter(
                        (n) =>
                            n.OptionLevelId === lvl &&
                            opt2.filter((k) => n.OptionId === k).length > 0
                    )
                    const v = filt.filter(
                        (n, i) =>
                            n.OptionParent === null ||
                            parIds.filter((element) =>
                                n.OptionParent?.split(',').includes(element)
                            ).length > 0
                    )

                    const result = v.map((a) => [a.OptionId, a.OptionName])
                    return result
                    // no need of 'else' after this 'if'
                }
                const filt = OptionMaster.filter((n) => n.OptionLevelId === lvl)
                const v = filt.filter(
                    (n, i) =>
                        n.OptionParent === null ||
                        parIds.filter((element) =>
                            n.OptionParent?.split(',').includes(element)
                        ).length > 0
                )
                const result = v.map((a) => [a.OptionId, a.OptionName])
                return result
            } else if (Sender.toLowerCase() === 'pt') {
                if (
                    PtPptMaster.filter(
                        (n) =>
                            n.OptionId !== null &&
                            opList.filter((p) => p === n.OptionId).length > 0
                    ).length === 0
                )
                    return null

                const opt1 = PtPptMaster.filter(
                    (n) =>
                        (n.PTFormula === PTFormula ||
                            n.PTFormula == null ||
                            n.PTFormula === '0') &&
                        (n.PPTFormula === PPTFormula ||
                            n.PPTFormula == null ||
                            n.PPTFormula === '0')
                )
                    .map((p) => p.OptionId)
                    .filter(
                        (value, index, self) => self.indexOf(value) === index
                    )

                const opt2 = opt1.filter((n) => n !== null)

                if (opt1.filter((n) => n === null).length > 0) {
                    const filt = OptionMaster.filter(
                        (n) => n.OptionLevelId === lvl
                    )
                    const v = filt.filter(
                        (n) =>
                            n.OptionParent === null ||
                            parIds.some((element) =>
                                n.OptionParent?.split(',').includes(element)
                            )
                    )
                    const result = v.map((a) => [a.OptionId, a.OptionName])
                    return result
                    // no need of 'else' after  return
                }
                const filt = OptionMaster.filter(
                    (n) =>
                        n.OptionLevelId === lvl &&
                        opt2.some((q) => n.OptionId === q)
                )
                const v = filt.filter(
                    (n) =>
                        n.OptionParent === null ||
                        parIds.some((element) =>
                            n.OptionParent?.split(',').includes(element)
                        )
                )

                const result = v.map((a) => [a.OptionId, a.OptionName])
                return result
            }
            return null
        },
        [mainProduct?.Value.FieldsSequence, masters, pptSeq, ptSeq]
    )

    // Load Product Sub Option by using Level, Sender and next Change Level
    const LoadSubOptions = useCallback(
        (lvl: number, Sender: string, ChangeLevel: number) => {
            const PT = !fields.txtPT ? form.getValues('@PR_PT') : '0'
            const PPT = !fields.txtPPT ? form.getValues('@PR_PPT') : '0'
            const nolevels = masters[0].OptionLevel?.length ?? 0
            let Parent = ''

            let levl = lvl
            while (levl > 1) {
                Parent = Parent.concat(
                    form.getValues(`@PR_OPTION_${Number(levl - 1)}`)
                ).concat(',')
                levl = Number(levl) - 1
            }

            const data =
                Sender.toLowerCase() === 'default'
                    ? FilterOptions(lvl, '', '0', '0', Sender, 0)
                    : FilterOptions(lvl, Parent, PT, PPT, Sender, ChangeLevel)

            // const dlProd = form.getValues(`ddlOPT${Number(lvl) - 1}`) // unused
            // const txtOpt = form.getValues(`txtOption${Number(lvl) - 1}`)

            // const divProd = form.getValues(`divoption${Number(lvl) - 1}`)
            // const divtxtOpt = form.getValues(`divtxtOption${Number(lvl) - 1}`)

            const json = data ?? []
            if (data == null) {
                // hide loader
                if (productId !== '40009') {
                    // LoadPTValue() // Load PT Value
                }
                return null
                // eslint-disable-next-line no-else-return
            } else if (json?.length === 0) {
                // disable & hide fields logicnolevels
                return []
            } else {
                const options = json.map(([value, label]) => ({
                    value,
                    label: label.toString(),
                }))

                if (json.length !== 1) {
                    if (mainProduct?.Value?.FieldsSequence?.length) {
                        // const defaultValue = LoadDefaultData('Option', lvl, 'DropDown')
                    }
                }
                return options
            }
        },
        [
            FilterOptions,
            fields.txtPPT,
            fields.txtPT,
            form,
            mainProduct?.Value?.FieldsSequence?.length,
            masters,
            productId,
        ]
    )

    // check if options for a dropdown depend on a pt value
    const checkOptionDependentOnPT = useCallback(
        (OptionLevelId: number) => {
            const opList = masters[0].OptionMaster.filter(
                (n) => n.OptionLevelId === OptionLevelId
            ).map((p) => p.OptionId)
            const isPTDependent = masters[0].PtPptMaster.some(
                (n) =>
                    n.OptionId != null && opList.some((q) => n.OptionId === q)
            )
            return isPTDependent
        },
        [masters]
    )

    // Bind Product Option
    const LoadOptionMaster = useCallback(() => {
        const maxLevel = masters[0].OptionLevel?.length ?? 0
        console.log('OptionMaster', masters[0].OptionMaster)
        function OptionSelectChange(id: { id: string; value: string }) {
            if (id.value === undefined) return
            const OptionId = id.value
            const lvl = Number(
                id.id.startsWith('@PR_OPTION_')
                    ? id.id.replace('@PR_OPTION_', '')
                    : id.id.replace('@OPTION_VALUE_', '')
            )

            const opList = masters[0].OptionMaster?.find(
                (n) => n.OptionId.toString() === OptionId
            )

            if (!(opList == null || opList.InputFieldType == null)) {
                const createInputField = (lvl: number, fieldType: string) => {
                    setDynamicDropdowns((prev) => {
                        const index = prev?.findIndex(
                            (dropdown) => dropdown.id === id.id
                        )
                        if (opList.OptionName === '') {
                            return prev?.map((dropdown) => {
                                if (
                                    dropdown.id ===
                                    `@PR_OPTION_${lvl.toString()}`
                                ) {
                                    const { onChange, options, ...rest } =
                                        dropdown
                                    return {
                                        ...rest,
                                        id: `@OPTION_VALUE_${lvl.toString()}`,
                                        label: opList.InputFieldName ?? '',
                                        fieldType,
                                    }
                                }
                                return dropdown
                            })
                        }
                        if (!prev || !index || index === -1) return prev
                        const newField = {
                            ...prev?.[index],
                            label: opList.InputFieldName ?? '',
                            fieldType,
                        }
                        if (!prev) return prev
                        const returnValue = [
                            ...prev.slice(0, index),
                            newField,
                            ...prev.slice(index + 1),
                        ]
                        console.log({ returnValue })
                        return returnValue
                    })
                }

                switch (opList.InputFieldType.toUpperCase()) {
                    case 'DOB':
                        createInputField(lvl, 'dob')
                        break
                    case 'STRING':
                        createInputField(lvl, 'text')
                        break
                    case 'CHECKBOX':
                        createInputField(lvl, 'checkbox')
                        break
                    default:
                        createInputField(lvl, 'number')
                }
            }
            Array.from({ length: 17 }).forEach((_, i) => {
                if (i <= lvl - 1) return
                const options = LoadSubOptions(i + 1, 'Option', lvl)
                if (options == null) return
                if (options.length === 1 && options[0].value !== '') {
                    const id = `@PR_OPTION_${(i + 1).toString()}`
                    if (form.getValues(id) !== options[0].value) {
                        form.setValue(id, options[0].value)
                        OptionSelectChange({
                            id,
                            value: String(options[0].value),
                        })
                    }
                }
                // if (options.length === 1 && options[0].value === '') {
                //     debugger
                // }
                setDynamicDropdowns((prev) =>
                    prev?.map((dropdown) => {
                        if (
                            dropdown.id === `@PR_OPTION_${(i + 1).toString()}`
                        ) {
                            return { ...dropdown, options }
                        }
                        return dropdown
                    })
                )
            })
        }
        const json = masters[0].OptionLevel ?? []

        const dynamicControl = json.map(
            ({ OptionLevelName, OptionLevelId }, index) => {
                const id = `@PR_OPTION_${OptionLevelId}`
                const options =
                    LoadSubOptions(OptionLevelId, 'Default', 0) ?? []
                const label = OptionLevelName
                const isPTDependent = checkOptionDependentOnPT(OptionLevelId)
                if (options.length === 1) {
                    setTimeout(() => {
                        form.setValue(id, options[0]?.value)
                        OptionSelectChange({
                            id,
                            value: String(options[0]?.value),
                        })
                    }, 100)
                }
                return {
                    level: OptionLevelId,
                    fieldType: 'dropdown' as const,
                    id,
                    isPTDependent,
                    label,
                    options,
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    onChange: (e: { target: any; type?: any }) => {
                        form.register(id).onChange(e)
                        OptionSelectChange({
                            id,
                            value: e?.target?.value?.toString(),
                        })
                    },
                }
            }
        )
        setDynamicDropdowns(dynamicControl)
    }, [LoadSubOptions, checkOptionDependentOnPT, form, masters])

    // ---MOVE THIS LOGIC TO checkOptionDependentOnPT function---
    // const OptionOnPtPPt = () => {
    //     const PTFormula = form.getValues('ddlPT')
    //     const OptionParent = masters[0].PtPptMaster.filter(
    //         (master) => master.PTFormula === PTFormula && !!master.OptionId
    //     )
    //     if (OptionParent.length) {
    //         const a = ''
    //     }
    // }

    const filteredDynamicDropdowns = useMemo(
        () =>
            dynamicDropdowns
                ?.map((field) => {
                    if (formPTValue !== undefined && field.isPTDependent) {
                        const options = LoadSubOptions(field.level, 'PT', 0)
                        return { ...field, options: options ?? [] }
                    }
                    return field
                })
                .filter(({ options, id, fieldType }) => {
                    if (options?.length || fieldType !== 'dropdown') {
                        return true
                    }
                    form.unregister(id) // remove from form
                    return false
                }),
        [LoadSubOptions, dynamicDropdowns, form, formPTValue]
    )

    return {
        LoadOptionMaster,
        LoadSubOptions,
        FilterOptions,
        setDynamicDropdowns,
        dynamicDropdowns: filteredDynamicDropdowns,
    }
}
