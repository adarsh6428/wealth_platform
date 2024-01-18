import { Box, Typography } from '@mui/material'
import { ICustomerContext } from 'src/providers'
import {
    IFNAGroup,
    IInvestingAttitudeGroup,
    TFNAQuestionGroup,
} from 'src/utilities'

export const FnaV2Constants = (
    customerData: ICustomerContext['customerData']
) => {
    const fnaDetailsConstant: TFNAQuestionGroup = {
        spendingOverview,
        financialSafeguards,
        investingAttitude: {
            ...investingAttitude,
            fields: investingAttitude.fields.map((field) => ({
                ...field,
                label: field.label.replace(
                    'CUSTOMER_FIRST_NAME',
                    customerData?.firstName || 'Customer'
                ),
            })),
        },
        incomeOverview,
    }
    return fnaDetailsConstant
}

export const spendingOverview: IFNAGroup = {
    label: 'Spending Overview',
    value: 'SO',
    fields: [
        {
            label: 'Current Life Stage',
            value: 'lifeStage' as const,
            type: 'radio',
            options: [
                {
                    optionId: 'YS',
                    label: 'Young and Single',
                    value: 50,
                },
                {
                    optionId: 'JM',
                    label: 'Just Married',
                    value: 40,
                },
                {
                    optionId: 'MK',
                    label: 'Married with Kids',
                    value: 30,
                },
                {
                    optionId: 'MG',
                    label: 'Married with Grown Up Children',
                    value: 20,
                },
                {
                    optionId: 'EL',
                    label: 'Elderly',
                    value: 10,
                },
            ],
        },
        {
            label: 'Financial Dependents',
            value: 'dependents' as const,
            type: 'radio',
            options: [
                {
                    label: 'No Dependents',
                    value: 40,
                },
                {
                    label: '1 to 2 ',
                    value: 30,
                },
                {
                    label: '3 to 4 ',
                    value: 20,
                },
                {
                    label: 'More than 4',
                    value: 10,
                },
            ],
        },
        {
            label: 'Monthly Credit Card Bills & Other EMIs',
            value: 'monthlyBills' as const,
            type: 'radio',
            options: [
                {
                    label: 'Doesn’t use credit',
                    value: 0,
                },
                {
                    label: 'Upto ₹25K',
                    value: 12500,
                },
                {
                    label: '₹25K to ₹50K',
                    value: 37500,
                },
                {
                    label: '₹50K to ₹1L',
                    value: 75000,
                },
                {
                    label: '₹1L - ₹2L',
                    value: 150000,
                },
                {
                    label: 'Above ₹2L',
                    value: 300000,
                },
            ],
        },
        {
            label: 'Monthly House Rent',
            value: 'monthlyRent' as const,
            type: 'radio',
            options: [
                {
                    label: "Doesn't Stay on rent",
                    value: 0,
                },
                {
                    label: 'Upto ₹25K',
                    value: 12500,
                },
                {
                    label: '₹25K to ₹50K',
                    value: 37500,
                },
                {
                    label: '₹50K to ₹1L',
                    value: 75000,
                },
                {
                    label: '₹1L - ₹2L',
                    value: 150000,
                },
                {
                    label: 'Above ₹2L',
                    value: 300000,
                },
            ],
        },
        {
            label: 'Regularly investments per month?',
            value: 'investmentPerMonth' as const,
            type: 'radio',
            options: [
                {
                    label: 'Doesn’t invest',
                    value: 0,
                },
                {
                    label: 'Upto ₹25K',
                    value: 12500,
                },
                {
                    label: '₹25K to ₹50K',
                    value: 37500,
                },
                {
                    label: '₹50K to ₹1L',
                    value: 75000,
                },
                {
                    label: '₹1L - ₹2L',
                    value: 150000,
                },
                {
                    label: 'Above ₹2L',
                    value: 300000,
                },
            ],
        },
        {
            label: 'OTHER Monthly Self And Family Expenses ',
            value: 'monthlyExpenses' as const,
            type: 'radio',
            options: [
                {
                    label: 'Upto ₹25K',
                    value: 12500,
                },
                {
                    label: '₹25K to ₹50K',
                    value: 37500,
                },
                {
                    label: '₹50K to ₹1L',
                    value: 75000,
                },
                {
                    label: '₹1L - ₹2L',
                    value: 150000,
                },
                {
                    label: 'Above ₹2L',
                    value: 300000,
                },
            ],
        },
        {
            label: 'Current Total Pending Loan Repayment',
            value: 'pendingLoan' as const,
            placeholder: 'Enter pending loan',
            type: 'currencyInput',
        },
    ],
}
export const financialSafeguards: IFNAGroup = {
    label: 'Financial Safeguards',
    value: 'FS',
    fields: [
        {
            label: 'Bank Balance + FD + Cash + Other Investments',
            value: 'savings',
            type: 'radio',
            options: [
                {
                    label: 'Upto ₹1L',
                    value: 50000,
                },
                {
                    label: '₹1L to ₹5L',
                    value: 300000,
                },
                {
                    label: '₹5L to ₹10L',
                    value: 750000,
                },
                {
                    label: '₹10L to ₹20L',
                    value: 1500000,
                },
                {
                    label: 'Above ₹20L',
                    value: 2650000,
                },
            ],
        },
        {
            label: 'Allocation of maximum money in current portfolio ',
            value: 'maxPortfolioMoney',
            type: 'radio',
            options: [
                // {
                // label: 'Cash', // not found in excel
                //     value: 'cash',
                // },
                {
                    label: 'Savings and FD',
                    value: 20,
                },
                {
                    label: 'Bonds',
                    value: 30,
                },
                {
                    label: 'Equities or MF',
                    value: 50,
                },
                {
                    label: 'Real Estate',
                    value: 40,
                },
                {
                    label: 'None',
                    value: 10,
                },
            ],
        },
        {
            label: 'Term Insurance Cover',
            value: 'termInsuranceCover',
            placeholder: 'Enter insurance cover',
            type: 'currencyInput',
        },
        {
            label: 'Health Insurance Cover',
            value: 'healthInsuranceCover',
            placeholder: 'Enter insurance cover',
            type: 'currencyInput',
        },
    ],
}
export const investingAttitude: IInvestingAttitudeGroup = {
    label: 'Investing Attitude',
    value: 'IA',
    fields: [
        {
            label: `What resembles CUSTOMER_FIRST_NAME's investing philosophy the most?`,
            value: 'investingPhilosophy',
            type: 'radioWithIcon',
            options: [
                {
                    optionId: 'LRLR',
                    label: (
                        <Typography variant="body1">
                            I <b>don’t want to lose any of my principal</b>{' '}
                            under any circumstances{' '}
                            <b>no matter how low my return is</b>.
                        </Typography>
                    ),
                    value: 10,
                    riskLevel: 'LOW RISK, LOW RETURNS',
                    riskColor: '#00FF38',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/water_lock.svg"
                        />
                    ),
                },
                {
                    optionId: 'LRMR',
                    label: (
                        <Typography variant="body1">
                            While <b>I don’t want to risk my principal</b>, I{' '}
                            <b>want more income than FDs</b> usually pay.
                        </Typography>
                    ),
                    value: 20,
                    riskLevel: 'LOW RISK, MEDIUM RETURNS',
                    riskColor: '#FFF500',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/psychiatry.svg"
                        />
                    ),
                },
                {
                    optionId: 'MRMR',
                    label: (
                        <Typography variant="body1">
                            I need stable income and return on investments{' '}
                            <b>much better than secure</b> return products,{' '}
                            <b>even if it means marginal erosion of capital</b>.
                        </Typography>
                    ),
                    value: 30,
                    riskLevel: 'MEDIUM RISK, MEDIUM RETURNS',
                    riskColor: '#FF8A00',
                    icon: (
                        <Box
                            component="img"
                            src="/assets/icons/potted_plant.svg"
                        />
                    ),
                },
                {
                    optionId: 'HRHR',
                    label: (
                        <Typography variant="body1">
                            I believe in the power of <b>compounding income</b>{' '}
                            and the potential for gain from stocks and want a
                            combination of the two,{' '}
                            <b>even if that means periodic losses</b>.
                        </Typography>
                    ),
                    value: 40,
                    riskLevel: 'HIGH RISK, HIGH RETURNS',
                    riskColor: '#ED4D46',
                    icon: <Box component="img" src="/assets/icons/park.svg" />,
                },
            ],
        },
        {
            label: 'Expected Investment Horizon',
            value: 'investmentHorizon',
            type: 'radio',
            options: [
                {
                    label: 'Less than 1 year',
                    value: 10,
                },
                {
                    label: '1 to 3 years',
                    value: 20,
                },

                {
                    label: '3 to 7 years',
                    value: 30,
                },
                {
                    label: '7 to 10 years',
                    value: 40,
                },
                {
                    label: 'More than 10 years',
                    value: 50,
                },
            ],
        },
    ],
}
export const incomeOverview: IFNAGroup = {
    label: 'Income Overview',
    value: 'IO',
    fields: [
        {
            label: 'Monthly Income',
            value: 'monthlyIncome',
            type: 'radio',
            options: [
                {
                    label: 'Up to ₹25k',
                    value: 12500,
                },
                {
                    label: '₹25k to ₹50K',
                    value: 37500,
                },
                {
                    label: '₹50K to ₹1L',
                    value: 75000,
                },
                {
                    label: '₹1L to ₹2L',
                    value: 150000,
                },
                {
                    label: 'Above ₹2L',
                    value: 300000,
                },
            ],
        },
        {
            label: 'Income Stability',
            value: 'incomeStability',
            type: 'radio',
            options: [
                {
                    label: 'Very Unstable',
                    value: 10,
                },
                {
                    label: 'Unstable',
                    value: 20,
                },
                {
                    label: 'Somewhat Stable',
                    value: 30,
                },
                {
                    label: 'Stable',
                    value: 40,
                },
                {
                    label: 'Very Stable',
                    value: 50,
                },
            ],
        },
    ],
}

export const RetirementQuestions: IFNAGroup = {
    label: 'Retirement Planning',
    // image: '/assets/images/Retirement_ICON.png',
    // isDynamicFields: false as const,
    value: 'RE',
    fields: [
        {
            label: 'Retirement starts at..',
            value: 'retireAge',
            placeholder: '--Select--',
            type: 'dropdown',
            options: [
                {
                    label: '60 Years',
                    value: 60,
                },
                {
                    label: '65 Years',
                    value: 65,
                },
                {
                    label: '70 Years',
                    value: 70,
                },
                {
                    label: '75 Years',
                    value: 75,
                },
                {
                    label: '80 Years',
                    value: 80,
                },
            ],
        },
        {
            label: 'Expected corpus for retirement',
            value: 'corpus',
            placeholder: 'Enter amount',
            type: 'currencyInputWords',
            helpText: (
                <Typography
                    textTransform="uppercase"
                    variant="caption"
                    fontWeight={700}
                    borderRadius={4}
                    mb={2}
                    py={0.5}
                    px={1}
                    bgcolor="primary.dark"
                >
                    WealthRight suggests - ₹2CR
                </Typography>
            ),
        },
        {
            label: 'How much has been already saved?',
            value: 'saved',
            placeholder: 'Enter savings',
            type: 'currencyInput',
        },
        {
            label: ' Current planning instrument?',
            value: 'planning',
            placeholder: '--Select--',
            type: 'dropdown',
            options: [
                {
                    label: 'None',
                    value: 'none',
                },
                {
                    label: 'EPF',
                    value: 'epf',
                },
                {
                    label: 'PPF',
                    value: 'ppf',
                },
                {
                    label: 'NPS',
                    value: 'nps',
                },
                {
                    label: 'Mutual Funds',
                    value: 'mutualFunds',
                },
                {
                    label: 'Other',
                    value: 'other',
                },
            ],
        },
        {
            label: ' At maturity, how do they expect the benefit disbursal?',
            value: 'benefitDisbursal',
            helpText: (
                <Typography variant="body2" color="grey.400">
                    Can be changed later
                </Typography>
            ),
            type: 'radio',
            options: [
                {
                    label: 'Lump-sum',
                    value: 'lumpSum',
                },
                {
                    label: ' Periodic',
                    value: 'periodic',
                },
            ],
        },
    ],
}

// const re = {
//     title: 'Retirement',
//     image: '/assets/images/Retirement_ICON.png',
//     isDynamicFields: false as const,
//     fields: [
//         {
//             label: 'My age is',
//             placeHolder: 'Enter Age',
//             type: 'number',
//             name: 'RE.age',
//         },
//         {
//             label: 'I am a Regular / Irregular Investor',
//             type: 'radio',
//             name: 'RE.investorType',
//             options: [
//                 { label: 'Regular', value: 'regular' },
//                 { label: 'Irregular', value: 'Irregular' },
//             ],
//         },
//         {
//             label: 'I wish to retire when I’m',
//             placeHolder: 'Enter retirement age',
//             type: 'number',
//             name: 'RE.retireAge',
//         },
//         {
//             label: 'My annual expenses are',
//             placeHolder: 'Enter annual expenses',
//             type: 'currency',
//             name: 'RE.annualExpenses',
//         },
//         {
//             label: 'I save in PF (monthly)',
//             placeHolder: 'Enter monthly PF',
//             type: 'currency',
//             name: 'RE.PFMonthly',
//         },
//         {
//             label: 'I have in PF (till date)',
//             placeHolder: 'Enter PF till date',
//             type: 'currency',
//             name: 'RE.PFTillDate',
//         },
//         {
//             label: 'And other investments worth',
//             placeHolder: 'Enter other investments',
//             type: 'currency',
//             name: 'RE.otherInvestments',
//         },
//     ],
// }
