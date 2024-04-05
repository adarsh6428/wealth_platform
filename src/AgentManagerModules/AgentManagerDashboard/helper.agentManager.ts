import { ScriptableContext } from 'chart.js'

export const backgroundGradient = (context: ScriptableContext<'line'>) => {
    const { ctx, height } = context.chart
    const gradient = ctx.createLinearGradient(0, 0, 0, height)
    gradient.addColorStop(0, 'rgba(0, 156, 197, .2)')
    gradient.addColorStop(1, 'rgba(0, 156, 197, 0.00)')
    return gradient
}

export const getEfficiency = ({
    score,
    total,
}: {
    score: number
    total: number
}) => {
    const efficiency: number = (score / total) * 100
    return +efficiency.toFixed(2)
}
