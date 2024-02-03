import {
    MinTwoDigitRegex,
    childAgeRegex,
    positiveRegexNum,
    yup,
} from 'src/utilities'

export const GoalsSchema = {
    DH: {
        title: 'Dream House',
        image: '/assets/images/Dream_House_ICON.png',
        isDynamicFields: false as const,
        fields: [
            {
                label: 'I have savings worth',
                placeHolder: 'Enter Savings Amount',
                name: 'DH.investments',
                type: 'currency',
            },
            {
                label: 'I want to buy a house worth',
                placeHolder: 'Enter House Price',
                name: 'DH.goalAmount',
                type: 'currency',
            },
            {
                label: 'By the year',
                placeHolder: 'Select Purchase Year',
                name: 'DH.futureYear',
                type: 'date',
            },
        ],
    },

    CE: {
        title: "Children's Education",
        image: '/assets/images/Childs_Education_ICON.png',
        isDynamicFields: true as const,
        fields: [],
    },

    RE: {
        title: 'Retirement',
        image: '/assets/images/Retirement_ICON.png',
        isDynamicFields: false as const,
        fields: [
            {
                label: 'My age is',
                placeHolder: 'Enter Age',
                type: 'number',
                name: 'RE.age',
            },
            {
                label: 'I am a Regular / Irregular Investor',
                type: 'radio',
                name: 'RE.investorType',
                options: [
                    { label: 'Regular', value: 'regular' },
                    { label: 'Irregular', value: 'Irregular' },
                ],
            },
            {
                label: 'I wish to retire when I’m',
                placeHolder: 'Enter retirement age',
                type: 'number',
                name: 'RE.retireAge',
            },
            {
                label: 'My annual expenses are',
                placeHolder: 'Enter annual expenses',
                type: 'currency',
                name: 'RE.annualExpenses',
            },
            {
                label: 'I save in PF (monthly)',
                placeHolder: 'Enter monthly PF',
                type: 'currency',
                name: 'RE.PFMonthly',
            },
            {
                label: 'I have in PF (till date)',
                placeHolder: 'Enter PF till date',
                type: 'currency',
                name: 'RE.PFTillDate',
            },
            {
                label: 'And other investments worth',
                placeHolder: 'Enter other investments',
                type: 'currency',
                name: 'RE.otherInvestments',
            },
        ],
    },

    DC: {
        title: 'Dream Car',
        image: '/assets/images/Dream_Car_ICON.png',
        isDynamicFields: false as const,
        fields: [
            {
                label: 'I have savings worth',
                placeHolder: 'Enter Savings Amount',
                name: 'DC.investments',
                type: 'currency',
            },
            {
                label: 'I want to buy a car worth',
                placeHolder: 'Enter Car Price',
                name: 'DC.goalAmount',
                type: 'currency',
            },
            {
                label: 'By the year',
                placeHolder: 'Select Purchase Year',
                name: 'DC.futureYear',
                type: 'date',
            },
        ],
    },

    VP: {
        title: 'Vacation Planning',
        image: '/assets/images/Travel_Abroad_ICON.png',
        isDynamicFields: false as const,
        fields: [
            {
                label: 'Money I have kept aside',
                placeHolder: 'Enter Savings Amount',
                name: 'VP.investments',
                type: 'currency',
            },
            {
                label: "I'm planning a vacation in year",
                placeHolder: 'Select Vacation Year',
                name: 'VP.futureYear',
                type: 'date',
            },
            {
                label: 'Which will cost me',
                placeHolder: 'Enter Vacation Cost',
                name: 'VP.goalAmount',
                type: 'currency',
            },
        ],
    },

    CM: {
        title: 'Children Marriage',
        image: '/assets/images/Destination_Wedding_ICON.png',
        isDynamicFields: true as const,
        fields: [],
    },

    WC: {
        title: 'Wealth Creation',
        image: '/assets/images/Destination_Wedding_ICON.png',
        isDynamicFields: false as const,
        fields: [
            {
                label: 'I have',
                placeHolder: 'Enter Savings Amount',
                name: 'WC.investments',
                type: 'currency',
            },
            {
                label: 'I wish to have',
                placeHolder: 'Enter Goal Amount',
                name: 'WC.goalAmount',
                type: 'currency',
            },
            {
                label: 'By investing for (years)',
                placeHolder: 'Enter number of years',
                name: 'WC.timeToGoal',
                type: 'number',
            },
        ],
    },

    SE: {
        title: 'Self Education',
        image: '/assets/images/Childs_Education_ICON.png',
        isDynamicFields: false as const,
        fields: [
            {
                label: "I've already saved",
                placeHolder: 'Enter Savings Amount',
                name: 'SE.investments',
                type: 'currency',
            },
            {
                label: 'My college fee will be',
                placeHolder: 'Enter Fees',
                name: 'SE.goalAmount',
                type: 'currency',
            },
            {
                label: 'Which I have to pay after (yrs)',
                placeHolder: 'Enter number of years',
                name: 'SE.timeToGoal',
                type: 'number',
            },
        ],
    },

    CG: {
        title: 'Custom Goal',
        image: '/assets/images/CustomGoal_ICON.png',
        isDynamicFields: false as const,
        fields: [
            {
                label: 'My goal is to',
                placeHolder: 'Enter Goal Name',
                name: 'CG.goalName',
                type: 'text',
            },
            {
                label: 'In the next (years)',
                placeHolder: 'Enter number of years',
                name: 'CG.timeToGoal',
                type: 'number',
            },
            {
                label: 'For which I need',
                placeHolder: 'Enter Goal Amount',
                name: 'CG.goalAmount',
                type: 'currency',
            },
            {
                label: 'And I already have',
                placeHolder: 'Enter Savings Amount',
                name: 'CG.investments',
                type: 'currency',
            },
            {
                label: 'Note to myself',
                placeHolder: 'Enter Note',
                name: 'CG.noteToSelf',
                type: 'text',
            },
        ],
    },
}
export const LifeStageOptions: Array<{
    label: string
    value: string
    imageUrl: string
    numericValue: number
    goalOptions: Array<keyof typeof GoalsSchema>
}> = [
    {
        label: 'Young and single',
        value: 'YS',
        numericValue: 50,
        imageUrl: '/assets/images/Young_Single 1.png',
        goalOptions: ['DH', 'CE', 'RE', 'DC', 'VP', 'CM', 'WC', 'SE', 'CG'],
    },
    {
        label: 'Just married',
        value: 'JM',
        numericValue: 40,
        imageUrl: '/assets/images/Just Married 1.png',
        goalOptions: ['DH', 'CE', 'RE', 'DC', 'VP', 'CM', 'WC', 'SE', 'CG'],
    },
    {
        label: 'Married with kids',
        value: 'MK',
        numericValue: 30,
        imageUrl: '/assets/images/Married With Kids 1.png',
        goalOptions: ['DH', 'CE', 'RE', 'DC', 'VP', 'CM', 'WC', 'SE', 'CG'],
    },
    {
        label: 'Married with grown up children',
        value: 'MG',
        numericValue: 20,
        imageUrl: '/assets/images/Young_Single 1.png',
        goalOptions: ['DH', 'CE', 'RE', 'DC', 'VP', 'CM', 'WC', 'SE', 'CG'],
    },
    {
        label: 'Elderly',
        value: 'EL',
        numericValue: 10,
        imageUrl: '/assets/images/Elderly 1.png',
        goalOptions: ['DH', 'CE', 'RE', 'DC', 'VP', 'CM', 'WC', 'SE', 'CG'],
    },
]

export const goalItems = [
    {
        title: 'Dream House',
        image: '/assets/images/Dream_House_ICON.png',
        value: 'DH',
    },
    {
        title: "Children's Education",
        image: '/assets/images/Childs_Education_ICON.png',
        value: 'CE',
    },
    {
        title: 'Retirement',
        image: '/assets/images/Retirement_ICON.png',
        value: 'RE',
    },
    {
        title: 'Dream Car',
        image: '/assets/images/Dream_Car_ICON.png',
        value: 'DC',
    },
    {
        title: 'Vacation Planning',
        image: '/assets/images/Travel_Abroad_ICON.png',
        value: 'VP',
    },
    {
        title: 'Children Marriage',
        image: '/assets/images/Destination_Wedding_ICON.png',
        value: 'CM',
    },
    {
        title: 'Wealth Creation',
        image: '/assets/images/Destination_Wedding_ICON.png',
        value: 'DW',
    },
    {
        title: 'Self Education',
        image: '/assets/images/Childs_Education_ICON.png',
        value: 'SE',
    },
    {
        title: 'Custom Goal',
        image: '/assets/images/CustomGoal_ICON.png',
        value: 'CG',
    },
]

export const BaseChildFields = [
    {
        label: 'I have',
        type: 'dropDown',
        name: 'CE.count',
        placeHolder: 'Choose an option',
        options: [
            { label: '1 Child', value: 1 },
            { label: '2 Children', value: 2 },
        ],
    },
]

export const BaseChildMarriageFields = [
    {
        label: 'I have',
        type: 'dropDown',
        name: 'CM.count',
        placeHolder: 'Choose an option',
        options: [
            { label: '1 Child', value: 1 },
            { label: '2 Children', value: 2 },
        ],
    },
]

export const SingleChildEducationFields = [
    {
        label: 'Child of age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CE.elderAge',
    },
    {
        label: 'Will go to college at age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CE.elderCollegeAge',
    },
    {
        label: 'Whose college fee is',
        placeHolder: 'Enter Fee',
        type: 'number',
        name: 'CE.elderCollegeFee',
    },
    {
        label: 'I have already saved',
        placeHolder: 'Enter Savings',
        type: 'number',
        name: 'CE.elderSavings',
    },
]

export const ChildrenEducationFields = [
    {
        label: 'Elder one of age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CE.elderAge',
    },
    {
        label: 'Will go to college at age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CE.elderCollegeAge',
    },
    {
        label: 'Whose college fee is',
        placeHolder: 'Enter Fee',
        type: 'number',
        name: 'CE.elderCollegeFee',
    },
    {
        label: 'I have already saved',
        placeHolder: 'Enter Savings',
        type: 'number',
        name: 'CE.elderSavings',
    },
    {
        label: 'Younger one of age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CE.youngerAge',
    },
    {
        label: 'Will go to college at age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CE.youngerCollegeAge',
    },
    {
        label: 'Whose college fee is',
        placeHolder: 'Enter Fee',
        type: 'number',
        name: 'CE.youngerCollegeFee',
    },
    {
        label: 'I have already saved',
        placeHolder: 'Enter Savings',
        type: 'number',
        name: 'CE.youngerSavings',
    },
]

export const SingleChildMarriageFields = [
    {
        label: 'Child of age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CM.elderAge',
    },
    {
        label: 'Will get married at age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CM.elderMarriageAge',
    },
    {
        label: 'Whose marriage expense will be',
        placeHolder: 'Enter Marriage Expense',
        type: 'number',
        name: 'CM.elderMarriageExpense',
    },
    {
        label: 'I have already saved',
        placeHolder: 'Enter Savings',
        type: 'number',
        name: 'CM.elderSavings',
    },
]

export const ChildrenMarriageFields = [
    {
        label: 'Elder one of age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CM.elderAge',
    },
    {
        label: 'Will get married at age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CM.elderMarriageAge',
    },
    {
        label: 'Whose marriage expense will be',
        placeHolder: 'Enter Marriage Expense',
        type: 'number',
        name: 'CM.elderMarriageExpense',
    },
    {
        label: 'I have already saved',
        placeHolder: 'Enter Savings',
        type: 'number',
        name: 'CM.elderSavings',
    },
    {
        label: 'Younger one of age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CM.youngerAge',
    },
    {
        label: 'Will get married at age',
        placeHolder: 'Enter Age',
        type: 'number',
        name: 'CM.youngerMarriageAge',
    },
    {
        label: 'Whose marriage expense will be',
        placeHolder: 'Enter Marriage Expense',
        type: 'number',
        name: 'CM.youngerMarriageExpense',
    },
    {
        label: 'I have already saved',
        placeHolder: 'Enter Savings',
        type: 'number',
        name: 'CM.youngerSavings',
    },
]

export const getFormValidationSchema = (
    goalsWithValues: Array<keyof typeof GoalsSchema>
) =>
    yup.object().shape({
        DH: yup.object().shape({
            investments: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('DH')
                        ? schema.required('Required')
                        : schema
                ),
            goalAmount: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('DH')
                        ? schema.required('Required')
                        : schema
                )
                .test(
                    'min',
                    'Enter valid Amount',
                    (value) => Number(value) > 0
                ),
            futureYear: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('DH')
                        ? schema.required('Required')
                        : schema
                ),
        }),
        CE: yup.object().shape({
            count: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CE')
                        ? schema.required('Required')
                        : schema
                ),
            elderAge: yup.string().when([], (_, schema) =>
                goalsWithValues.includes('CE')
                    ? schema
                          .required('Required')
                          .matches(childAgeRegex, 'Enter valid Age')
                          .test(
                              'is-same-as-elder-age',
                              'Elder Age must be greater than Younger Age',
                              function (value) {
                                  const elderAge = this.resolve(
                                      yup.ref('youngerAge')
                                  )
                                  const noOfChild = this.resolve(
                                      yup.ref('count')
                                  )
                                  if (Number(noOfChild) > 1) {
                                      return Number(value) >= Number(elderAge)
                                  }
                                  return true
                              }
                          )
                    : schema
            ),
            elderCollegeAge: yup.string().when([], (_, schema) =>
                goalsWithValues.includes('CE')
                    ? schema
                          .required('Required')
                          .matches(childAgeRegex, 'Enter valid Age')
                          .test(
                              'is-same-as-elderCollegeAge-age',
                              'Enter valid Age',
                              function (value) {
                                  const elderCollegeAge = this.resolve(
                                      yup.ref('elderAge')
                                  )
                                  return (
                                      Number(value) >= Number(elderCollegeAge)
                                  )
                              }
                          )
                    : schema
            ),
            elderCollegeFee: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CE')
                        ? schema
                              .required('Required')
                              .max(18, 'maximum limit is 18')
                              .matches(positiveRegexNum, 'Enter valid Fees')
                        : schema
                ),
            elderSavings: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CE')
                        ? schema
                              .required('Required')
                              .max(18, 'maximum limit is 18')
                              .matches(positiveRegexNum, 'Enter valid Savings')
                        : schema
                ),
            youngerAge: yup
                .string()
                .nullable()
                .when(['count'], {
                    is: (count: string) =>
                        count === '2' && goalsWithValues.includes('CE'),
                    then: (schema) =>
                        schema
                            .required('Required')
                            .matches(childAgeRegex, 'Enter valid Age')
                            .test(
                                'is-same-as-younger-age',
                                'Younger Age must be lesser than Elder Age',
                                function (value) {
                                    const youngerAge = this.resolve(
                                        yup.ref('elderAge')
                                    )
                                    return Number(value) <= Number(youngerAge)
                                }
                            ),
                    otherwise: (schema) => schema,
                }),
            youngerCollegeAge: yup
                .string()
                .nullable()
                .when(['count'], {
                    is: (count: string) =>
                        count === '2' && goalsWithValues.includes('CE'),
                    then: (schema) =>
                        schema
                            .required('Required')
                            .matches(childAgeRegex, 'Enter valid Age')
                            .test(
                                'is-same-as-youngerCollegeAge-age',
                                'Enter valid Age',
                                function (value) {
                                    const youngerCollegeAge = this.resolve(
                                        yup.ref('youngerAge')
                                    )
                                    return (
                                        Number(value) >=
                                        Number(youngerCollegeAge)
                                    )
                                }
                            ),
                    otherwise: (schema) => schema,
                }),
            youngerCollegeFee: yup
                .string()
                .nullable()
                .when(['count'], {
                    is: (count: string) =>
                        count === '2' && goalsWithValues.includes('CE'),
                    then: (schema) =>
                        schema
                            .required('Required')
                            .max(18, 'maximum limit is 18')
                            .matches(positiveRegexNum, 'Enter valid Savings'),
                    otherwise: (schema) => schema,
                }),
            youngerSavings: yup
                .string()
                .nullable()
                .when(['count'], {
                    is: (count: string) =>
                        count === '2' && goalsWithValues.includes('CE'),
                    then: (schema) =>
                        schema
                            .required('Required')
                            .max(18, 'maximum limit is 18')
                            .matches(positiveRegexNum, 'Enter valid Savings'),
                    otherwise: (schema) => schema,
                }),
        }),
        RE: yup.object().shape({
            age: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('RE')
                        ? schema
                              .required('Required')
                              .matches(childAgeRegex, 'Enter valid Age')
                        : schema
                ),
            investorType: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('RE')
                        ? schema.required('Required')
                        : schema
                ),
            retireAge: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('RE')
                        ? schema
                              .required('Required')
                              .matches(childAgeRegex, 'Enter valid Age')
                        : schema
                ),
            annualExpenses: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('RE')
                        ? schema
                              .required('Required')
                              .matches(positiveRegexNum, 'Enter valid expenses')
                        : schema
                ),
            PFMonthly: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('RE')
                        ? schema
                              .required('Required')
                              .matches(positiveRegexNum, 'Enter valid PF')
                        : schema
                ),
            PFTillDate: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('RE')
                        ? schema.required('Required')
                        : schema
                ),
            otherInvestments: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('RE')
                        ? schema.required('Required')
                        : schema
                ),
        }),
        DC: yup.object().shape({
            investments: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('DC')
                        ? schema.required('Required')
                        : schema
                ),
            goalAmount: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('DC')
                        ? schema.required('Required')
                        : schema
                )
                .test(
                    'min',
                    'Enter valid Amount',
                    (value) => Number(value) > 0
                ),
            futureYear: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('DC')
                        ? schema.required('Required')
                        : schema
                ),
        }),
        VP: yup.object().shape({
            investments: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('VP')
                        ? schema.required('Required')
                        : schema
                ),
            futureYear: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('VP')
                        ? schema.required('Required')
                        : schema
                ),
            goalAmount: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('VP')
                        ? schema.required('Required')
                        : schema
                )
                .test(
                    'min',
                    'Enter valid Amount',
                    (value) => Number(value) > 0
                ),
        }),
        WC: yup.object().shape({
            investments: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('WC')
                        ? schema.required('Required')
                        : schema
                )
                .test(
                    'min',
                    'Enter valid Amount',
                    (value) => Number(value) > 0
                ),
            goalAmount: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('WC')
                        ? schema.required('Required')
                        : schema
                )
                .test(
                    'min',
                    'Enter valid Amount',
                    (value) => Number(value) > 0
                ),
            timeToGoal: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('WC')
                        ? schema.required('Required')
                        : schema
                ),
        }),
        SE: yup.object().shape({
            investments: yup
                .string() // to check type is string
                .when([], (_, schema) =>
                    goalsWithValues.includes('SE')
                        ? schema.required('Required')
                        : schema
                ),
            goalAmount: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('SE')
                        ? schema.required('Required')
                        : schema
                ),
            timeToGoal: yup
                .number()
                .when([], (_, schema) =>
                    goalsWithValues.includes('SE')
                        ? schema
                              .required('Required')
                              .max(
                                  99,
                                  'pay after year should be less than 99yrs'
                              )
                              .min(0)
                        : schema
                ),
        }),
        CG: yup.object().shape({
            goalName: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CG')
                        ? schema.required('Required').min(3, 'Enter Valid Goal')
                        : schema
                ),
            timeToGoal: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CG')
                        ? schema.required('Required')
                        : schema
                )
                .test('min', 'Enter valid Time', (value) => Number(value) > 0),
            goalAmount: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CG')
                        ? schema.required('Required')
                        : schema
                )
                .test(
                    'min',
                    'Enter valid Amount',
                    (value) => Number(value) > 0
                ),
            investments: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CG')
                        ? schema.required('Required')
                        : schema
                ),
            noteToSelf: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CG')
                        ? schema
                              .required('Required')
                              .min(3, 'Enter Valid Notes')
                        : schema
                ),
        }),

        CM: yup.object().shape({
            count: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CM')
                        ? schema.required('Required')
                        : schema
                ),
            elderAge: yup.string().when([], (_, schema) =>
                goalsWithValues.includes('CM')
                    ? schema
                          .required('Required')
                          .matches(childAgeRegex, 'Enter valid Age')
                          .test(
                              'is-same-as-elder-age',
                              'Elder Age must be greater than Younger Age',
                              function (value) {
                                  const youngerAge = this.resolve(
                                      yup.ref('youngerAge')
                                  )
                                  const noOfChild = this.resolve(
                                      yup.ref('count')
                                  )
                                  if (Number(noOfChild) > 1) {
                                      return Number(value) >= Number(youngerAge)
                                  }
                                  return true
                              }
                          )
                    : schema
            ),
            elderMarriageAge: yup.string().when([], (_, schema) =>
                goalsWithValues.includes('CM')
                    ? schema
                          .required('Required')
                          .matches(childAgeRegex, 'Enter valid Age')
                          .test(
                              'is-same-as-elderMarriage-age',
                              'Enter valid Age',
                              function (value) {
                                  const elderMarriageAge = this.resolve(
                                      yup.ref('elderAge')
                                  )
                                  return (
                                      Number(value) >= Number(elderMarriageAge)
                                  )
                              }
                          )
                    : schema
            ),
            elderMarriageExpense: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CM')
                        ? schema
                              .required('Required')
                              .max(18, 'maximum limit is 18')
                              .min(0)
                              .matches(positiveRegexNum, 'Enter valid expenses')
                        : schema
                ),
            elderSavings: yup
                .string()
                .when([], (_, schema) =>
                    goalsWithValues.includes('CM')
                        ? schema
                              .required('Required')
                              .max(18, 'maximum limit is 18')
                              .min(0)
                              .matches(MinTwoDigitRegex, 'Enter valid savings')
                        : schema
                ),
            youngerAge: yup.string().when(['count'], {
                is: (count: string) =>
                    count === '2' && goalsWithValues.includes('CM'),
                then: (schema) =>
                    schema
                        .required('Required')
                        .matches(childAgeRegex, 'Enter valid Age')
                        .test(
                            'is-same-as-younger-age',
                            'Younger Age must be lesser than Elder Age',
                            function (value) {
                                const elderAge = this.resolve(
                                    yup.ref('elderAge')
                                )
                                return Number(value) <= Number(elderAge)
                            }
                        ),
                otherwise: (schema) => schema,
            }),
            youngerMarriageAge: yup.string().when(['count'], {
                is: (count: string) =>
                    count === '2' && goalsWithValues.includes('CM'),
                then: (schema) =>
                    schema
                        .required('Required')
                        .matches(childAgeRegex, 'Enter valid Age')
                        .test(
                            'is-same-as-youngerMarriageAge-age',
                            'Enter valid Age',
                            function (value) {
                                const youngerMarriageAge = this.resolve(
                                    yup.ref('youngerAge')
                                )
                                return (
                                    Number(value) >= Number(youngerMarriageAge)
                                )
                            }
                        ),
                otherwise: (schema) => schema,
            }),
            youngerMarriageExpense: yup.string().when(['count'], {
                is: (count: string) =>
                    count === '2' && goalsWithValues.includes('CM'),
                then: (schema) =>
                    schema
                        .required('Required')
                        .max(18, 'maximum limit is 18')
                        .min(0)
                        .matches(positiveRegexNum, 'Enter valid expenses'),
                otherwise: (schema) => schema,
            }),
            youngerSavings: yup.string().when(['count'], {
                is: (count: string) =>
                    count === '2' && goalsWithValues.includes('CM'),
                then: (schema) =>
                    schema
                        .required('Required')
                        .max(18, 'maximum limit is 18')
                        .min(0)
                        .matches(MinTwoDigitRegex, 'Enter valid savings'),
                otherwise: (schema) => schema,
            }),
        }),
    })

export type TGoalFormSchema = yup.InferType<
    ReturnType<typeof getFormValidationSchema>
>

export type TGoalSchema = typeof GoalsSchema
export type TGoalSchemaKey = keyof typeof GoalsSchema
export type TGoalSchemaValue = TGoalSchema[TGoalSchemaKey]
