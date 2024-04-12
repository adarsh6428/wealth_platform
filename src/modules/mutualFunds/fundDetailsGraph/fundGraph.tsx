import { CircularProgress, Stack, useTheme } from '@mui/material'
import {
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    Title,
    Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { useFundGraph } from '.'
import { TGraphTabs } from '..'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
)

export const FundGraph = ({
    selectedGraphTab,
    showCategoryAverage,
    categoryId,
}: {
    selectedGraphTab: TGraphTabs
    showCategoryAverage: boolean
    categoryId: string
}) => {
    const theme = useTheme()
    const { dates, dataPoints, categoryAverageDataPoints, getNavGraphValues } =
        useFundGraph({
            selectedGraphTab,
            categoryId,
        })
    const formattedDates = dates?.map((dateString) => {
        const [year, month, day] = dateString.split('-').map(Number)
        return new Date(year, month - 1, day).toLocaleDateString('en-GB') // 'dd/mm/yyyy'
    })
    const data = [
        {
            label: 'NAV',
            data: dataPoints,
            fill: false,
            borderColor: `${theme.palette.common.incomeLeft}`,
            tension: 0.1,
            pointRadius: 1,
            borderWidth: 1.5,
        },
        {
            label: 'Category Average',
            data: categoryAverageDataPoints,
            fill: false,
            borderColor: `${theme.palette.common.white}`,
            tension: 0.1,
            pointRadius: 1,
            borderWidth: 1.5,
        },
    ]

    return getNavGraphValues.isLoading ? (
        <Stack alignItems="center" py={4}>
            <CircularProgress color="secondary" />
        </Stack>
    ) : (
        <Line
            options={{
                scales: {
                    x: {
                        display: false,
                    },
                    y: {
                        // display: false,
                    },
                },
                plugins: {
                    legend: {
                        display: false,
                    },
                },
            }}
            data={{
                labels: formattedDates,
                datasets: showCategoryAverage ? data : [data[0]],
            }}
        />
    )
}
