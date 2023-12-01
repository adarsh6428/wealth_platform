import { useTheme } from '@mui/material'
import { Line } from 'react-chartjs-2'
import { useFundGraph } from '.'
import { TGraphTabs } from '..'

export const FundGraph = ({
    selectedGraphTab,
}: {
    selectedGraphTab: TGraphTabs
}) => {
    const theme = useTheme()
    const { dates, dataPoints } = useFundGraph(selectedGraphTab)
    return (
        <Line
            options={{
                scales: {
                    x: {
                        display: false,
                    },
                    y: {
                        display: false,
                    },
                },
                plugins: {
                    legend: {
                        display: false,
                    },
                },
            }}
            data={{
                labels: dates,
                datasets: [
                    {
                        label: 'NAV',
                        data: dataPoints,
                        fill: false,
                        borderColor: `${theme.palette.common.incomeLeft}`,
                        tension: 0.1,
                        pointRadius: 1,
                        borderWidth: 1.5,
                    },
                ],
            }}
        />
    )
}
