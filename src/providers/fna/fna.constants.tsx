import { Stack, Typography } from '@mui/material'
import { IFNADataContext } from '.'

export const FnaSteps = [
    {
        id: 'EF',
        title: 'Emergency Fund',

        key: 'emergency-fund',
        heading: (
            <Typography variant="h4">
                Why do I have a need for an emergency fund?
            </Typography>
        ),
        description: (
            <Stack>
                <Typography paddingBottom={3}>
                    Emergency funds create a <strong>financial buffer</strong>{' '}
                    that can{' '}
                    <strong>
                        {' '}
                        keep you afloat in a time of need without having to rely{' '}
                    </strong>{' '}
                    on credit cards or high-interest loans.
                </Typography>

                <Typography>
                    It can be <strong>especially important </strong> to have an
                    emergency fund <strong> if you have debt, </strong> because
                    it can help you avoid borrowing more.
                </Typography>
            </Stack>
        ),
    },
    {
        id: 'LI',
        title: 'Life Insurance',
        key: 'life-insurance',
        heading: (
            <Typography variant="h4">
                What is the right amount of life insurance cover for me?
            </Typography>
        ),
        description: (
            <Stack>
                <Typography paddingBottom={3}>
                    The life insurance coverage amount should be{' '}
                    <strong>enough to support your family</strong> financially{' '}
                    <strong>after you.</strong>
                </Typography>
                <Typography>
                    It is recommended to have{' '}
                    <strong>
                        life cover of at least ten times the annual income.
                    </strong>
                </Typography>
            </Stack>
        ),
    },
    {
        id: 'DD',
        title: 'Debt Diagnosis',
        key: 'debt-diagnosis',
        heading: (
            <Typography variant="h4">
                {' '}
                Why do I need to Diagnose my Debt Score?
            </Typography>
        ),
        description: (
            <Stack>
                <Typography>
                    It matters because a{' '}
                    <strong>wrong diagnosis of a problem</strong> is a{' '}
                    <strong>bad starting point</strong> for{' '}
                    <strong>remedies</strong>.
                </Typography>
            </Stack>
        ),
    },
    {
        id: 'SH',
        title: 'Spending Habit',
        key: 'spending-habits',
        heading: (
            <Typography variant="h4" fontWeight={800}>
                Why should I check my Spending Habit?
            </Typography>
        ),
        description: (
            <Typography>
                Checking spending habits is{' '}
                <strong> important to maintain financial health</strong>, make
                <strong>informed decisions</strong>, and achieve{' '}
                <strong> long-term financial goals.</strong>
            </Typography>
        ),
    },
    {
        id: 'FA',
        title: 'Financial Appetite',
        key: 'financial-appetite',
        heading: (
            <Typography variant="h4" fontWeight={800}>
                Why should I check my Financial Appetite?
            </Typography>
        ),
        description: (
            <Typography>
                Checking your financial appetite helps{' '}
                <strong> align your investment choices</strong> with your
                evolving risk tolerance, financial goals, and overall financial
                well-being.
            </Typography>
        ),
    },
]
export const FnaKeyInfoMap = FnaSteps?.reduce(
    (acc, curr) => {
        acc[curr.key] = curr
        return acc
    },
    {} as Record<string, (typeof FnaSteps)[0]>
)

export function getAgeScore(clientAge: number) {
    let dobScoreValue = 0
    switch (true) {
        case clientAge < 30:
            dobScoreValue = 50
            break
        case clientAge >= 30 && clientAge < 40:
            dobScoreValue = 40
            break
        case clientAge >= 40 && clientAge < 50:
            dobScoreValue = 30
            break
        case clientAge >= 50 && clientAge < 60:
            dobScoreValue = 20
            break
        case clientAge > 60:
            dobScoreValue = 10
            break
        default:
            dobScoreValue = 0
            break
    }
    return { dobScoreValue }
}
export function getPrefillData(
    fnaScoreDetail: IFNADataContext['fnaScoreDetail'],
    fnaType: string
) {
    const prefillData = fnaScoreDetail.find((fna) => fna.fnaId === fnaType)
    if (prefillData !== undefined && Object.keys(prefillData).length > 0) {
        return JSON.parse(prefillData?.input)
    }
}
export function getTotalScore(totalScore: number) {
    let finalScore = 0
    let categoryType = ''
    let categoryTypeCode = ''
    let equity = 0
    let fixIncome = 0
    switch (true) {
        case totalScore >= 80 && totalScore < 138:
            finalScore = 4
            categoryType = 'Conservative'
            categoryTypeCode = 'CONS'
            equity = 30
            fixIncome = 70
            break
        case totalScore >= 138 && totalScore < 196:
            finalScore = 8
            categoryType = 'Moderately Conservative'
            categoryTypeCode = 'MOCN'
            equity = 50
            fixIncome = 50
            break
        case totalScore >= 196 && totalScore < 254:
            finalScore = 12
            categoryType = 'Moderate'
            categoryTypeCode = 'MODE'
            equity = 60
            fixIncome = 40
            break
        case totalScore >= 254 && totalScore < 312:
            finalScore = 16
            categoryType = 'Moderately Aggressive'
            categoryTypeCode = 'MODA'
            equity = 70
            fixIncome = 30
            break
        case totalScore >= 312 && totalScore <= 370:
            finalScore = 20
            categoryType = 'Aggressive'
            categoryTypeCode = 'AGGR'
            equity = 80
            fixIncome = 20
            break
        default:
            equity = 0
            fixIncome = 0
            finalScore = 0
            break
    }

    return { finalScore, categoryType, categoryTypeCode, equity, fixIncome }
}

export function mapRange(
    value: number,
    oldMin: number,
    oldMax: number,
    newMin: number,
    newMax: number
): number {
    if (value < oldMin) {
        return newMin
    }
    if (value > oldMax) {
        return newMax
    }

    const percentage = (value - oldMin) / (oldMax - oldMin)

    const newValue = newMin + percentage * (newMax - newMin)
    return newValue
}
