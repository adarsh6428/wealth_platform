import { useCallback, useMemo, useState } from 'react'
import { UseFormReturn, useWatch } from 'react-hook-form'
import { JSONValue } from 'src/utilities'
import { IFundsTableData } from '../types'

interface IUseLoadFundValue {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: UseFormReturn<any, any, undefined>
    funds: JSONValue[]
}

export const useLoadFundValue = ({ funds, form }: IUseLoadFundValue) => {
    const [fundsTableData, setFundsTableData] = useState<IFundsTableData>()

    const fundIds =
        fundsTableData?.data?.map(({ fundAllocationId }) => fundAllocationId) ??
        []

    const formFunds = useWatch({ control: form.control, name: fundIds })

    const totalFund = useMemo(
        () => formFunds.reduce((acc, fund) => acc + Number(fund), 0),
        [formFunds]
    )

    const LoadFundValue = useCallback(() => {
        const json = funds as {
            // replace with funds
            FundId: number
            FundName: string
            FundUIN: string
        }[]
        if (json.length > 0) {
            //  hide partialWithdraw
            const fundsTableRows = json.map(
                ({ FundId, FundName, FundUIN }, index) => ({
                    id: FundId,
                    fundName: FundName,
                    fundAllocationId: `@FundPer${index + 1}`,
                    fundUIN: FundUIN,
                })
            )
            fundsTableRows.forEach((row, index) => {
                form.setValue(`FundId${index + 1}`, row.id)
            })
            const tableData = {
                title: FUNDS_TITLE,
                headers: FUNDS_COLUMNS,
                data: fundsTableRows,
            }
            setFundsTableData(tableData)
        }
    }, [form, funds])
    return { fundsTableData, LoadFundValue, totalFund }
}

const FUNDS_TITLE = 'Funds Choice'
const FUNDS_COLUMNS = [
    { field: 'fundName', headerName: 'Fund Name' },
    { field: 'fundAllocation', headerName: 'Fund Allocation' },
    // { field: 'fundUIN', headerName: 'SFIN Codes' },
]

const mockData = [
    {
        FundId: 1,
        FundName: 'Protector II',
        FundUIN: 'ULIF00915/12/09PROTECTOR2117',
        Flag: 0,
    },
    {
        FundId: 3,
        FundName: 'Balancer II',
        FundUIN: 'ULIF01015/12/09BALANCER2F117',
        Flag: 0,
    },
    {
        FundId: 4,
        FundName: 'Flexi Cap',
        FundUIN: 'ULIF01315/12/09FLEXICAPFN117',
        Flag: 0,
    },
    {
        FundId: 6,
        FundName: 'Virtue II',
        FundUIN: 'ULIF01215/12/09VIRTUE2FND117',
        Flag: 0,
    },
    {
        FundId: 7,
        FundName: 'Liquid Fund',
        FundUIN: 'ULIF01909/10/15LIQUIDFUND117',
        Flag: 0,
    },
    {
        FundId: 8,
        FundName: 'Multiplier III',
        FundUIN: 'ULIF01809/10/15MULTIPLIE3117',
        Flag: 0,
    },
    {
        FundId: 9,
        FundName: 'Bond Opportunities Fund',
        FundUIN: 'ULIF02401/01/18BONDOPPORT117',
        Flag: 0,
    },
    {
        FundId: 10,
        FundName: 'Balanced Opportunities Fund',
        FundUIN: 'ULIF02301/01/18BALANCEOPP117',
        Flag: 0,
    },
    {
        FundId: 11,
        FundName: 'Premier Multi-cap Fund',
        FundUIN: 'ULIF02101/01/18MULTICAPFN117',
        Flag: 0,
    },
    {
        FundId: 12,
        FundName: 'Mid Cap Fund',
        FundUIN: 'ULIF02501/01/18MIDCAPFUND117',
        Flag: 0,
    },
    {
        FundId: 13,
        FundName: 'CREST (thematic fund)',
        FundUIN: 'ULIF02201/01/18CRESTTHEMF117',
        Flag: 0,
    },
]
