import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js'
import React from 'react'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

interface ChartProps {
    data: number[]
    labels: string[]
    chartType: 'doughnut' | 'pie'
}

const DoughnutPieChart: React.FC<ChartProps> = () => {
    const data = {
        datasets: [
            {
                label: 'Current,Gap',
                data: [3, 6],
                backgroundColor: ['#009CC5', '#E7615B'],
                borderColor: ['#009CC5', '#E7615B'],
            },
        ],
    }
    const options = {}

    return (
        <div>
            <Doughnut data={data} options={options} />
        </div>
    )
}

export default DoughnutPieChart
