import { Box } from '@mui/material'
import HorizontalDivider from 'components/Atoms/Dividers/HorizontalDivider'
import CenteredTitle from 'components/Atoms/Text/CenteredTitle'
import { BarChart } from 'components/Atoms/Charts/chartJs/barChartOptions'
import { sum } from 'lodash'
import numeral from 'numeral'
import { UserGoalAndTask } from './UserGoalsLayout'
import GoalsBarChartByStatus from './GoalBarChartByCompleted'
import BasicPieChart from 'components/Atoms/Charts/chartJs/BasicPieChart'
import { calculatePercent } from 'lib/util/numberUtil'

const GoalCharts = ({ barChart, goalTasks }: { barChart: BarChart; goalTasks: UserGoalAndTask[] }) => {
  const tasks = goalTasks.flatMap((m) => m.tasks)
  const pastDuePerc = calculatePercent(barChart.numbers[0], tasks.length)
  const inProgPerc = calculatePercent(barChart.numbers[1], tasks.length)
  const completePerc = calculatePercent(barChart.numbers[2], tasks.length)
  const pieChart: BarChart = {
    colors: barChart.colors,
    labels: barChart.labels,
    numbers: [pastDuePerc, inProgPerc, completePerc],
    rawData: goalTasks,
  }
  return (
    <>
      <Box pb={2}>
        <CenteredTitle title={`Goal Completion`} />
        <Box>
          <GoalsBarChartByStatus goalTasks={goalTasks} />
        </Box>
        <HorizontalDivider />
        <Box display={'flex'} justifyContent={'center'} alignItems={'center'} pt={3}>
          <Box>
            <BasicPieChart barChart={pieChart} title={`${numeral(sum(barChart.numbers)).format('###,###')} Tasks By Status`} />
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default GoalCharts
