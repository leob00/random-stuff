import { Box, Stack } from '@mui/material'
import AddGoalForm from 'components/Molecules/Forms/AddGoalForm'
import GoalsMenu from 'components/Molecules/Menus/GoalsMenu'
import { CasinoRedTransparent, CasinoBlueTransparent, CasinoGreenTransparent } from 'components/themes/mainTheme'
import dayjs from 'dayjs'
import { constructUserGoalPk, constructUserGoalsKey } from 'lib/backend/api/aws/util'
import { putUserGoals } from 'lib/backend/csr/nextApiWrapper'
import { getGoalStats } from 'lib/backend/userGoals/userGoalUtil'
import { getUtcNow } from 'lib/util/dateUtil'
import { orderBy } from 'lodash'
import { UserGoalAndTask } from './UserGoalsLayout'
import { BarChart } from 'components/Atoms/Charts/chartJs/barChartOptions'
import { weakEncrypt } from 'lib/backend/encryption/useEncryptor'
import GoalsSummary from 'components/Organizms/user/goals/GoalsSummary'
import PrimaryButton from 'components/Atoms/Buttons/PrimaryButton'
import FormDialog from 'components/Atoms/Dialogs/FormDialog'
import UserGoalsList from './UserGoalsList'
import StaticAutoComplete from 'components/Atoms/Inputs/StaticAutoComplete'
import { DropdownItem } from 'lib/models/dropdown'
import { useState } from 'react'
import { UserGoal } from './goalModels'
import { sortArray } from 'lib/util/collections'
import { useRouter } from 'next/navigation'

const UserGoalsDisplay = ({ goalsAndTasks, username, onRefresh }: { goalsAndTasks: UserGoalAndTask[]; username: string; onRefresh: () => void }) => {
  const [summaryChart, setSummaryChart] = useState<BarChart | undefined>(undefined)
  const [showAddGoalForm, setShowAddGoalForm] = useState(false)
  const [searchWithinList, setSearchWithinList] = useState('')
  const allGoals = goalsAndTasks.flatMap((m) => m.goal)
  const goalsKey = constructUserGoalsKey(username)
  const router = useRouter()

  const goalsAutoComplete: DropdownItem[] = sortArray(allGoals, ['body'], ['asc']).map((m) => {
    return {
      text: m.body ?? '',
      value: m.id ?? '',
    }
  })

  const handleAddGoal = async (item: UserGoal) => {
    let newGoals = goalsAndTasks.flatMap((m) => m.goal)
    if (!item.id) {
      item.id = constructUserGoalPk(username)
      item.dateCreated = getUtcNow().format()
      item.stats = getGoalStats([])
    }
    item.dateModified = getUtcNow().format()
    newGoals.push(item)
    newGoals = orderBy(newGoals, ['dateModified'], ['desc'])
    await putUserGoals(goalsKey, newGoals)
    await handleShowEditGoal(item)
  }

  const handleShowEditGoal = async (item: UserGoal) => {
    const goalId = encodeURIComponent(weakEncrypt(item.id!))
    const token = encodeURIComponent(weakEncrypt(username))
    router.push(`/personal/goals/${goalId}`)
  }
  const handleShowAddGoalForm = () => {
    setShowAddGoalForm(true)
  }

  const handleShowCharts = async () => {
    const filtered = goalsAndTasks.filter((m) => !m.goal.deleteCompletedTasks)

    const tasks = filtered.flatMap((m) => m.tasks)
    const inProgCount = tasks.filter((e) => e.status !== 'completed')
    const completeCount = tasks.filter((e) => e.status === 'completed').length
    const pastDueCount = inProgCount.filter((e) => e.dueDate !== undefined && dayjs(e.dueDate).isBefore(dayjs())).length

    const barChart: BarChart = {
      colors: [CasinoRedTransparent, CasinoBlueTransparent, CasinoGreenTransparent],
      labels: ['past due', 'in progress', 'completed'],
      numbers: [pastDueCount, inProgCount.length, completeCount],
    }
    setSummaryChart(barChart)
  }

  const handleCloseCharts = () => {
    setSummaryChart(undefined)
  }

  const filterGoals = () => {
    if (searchWithinList.length > 0) {
      return allGoals.filter((m) => m.body!.toLowerCase().startsWith(searchWithinList.toLowerCase()))
    }
    return allGoals
  }
  const handleSelectGoal = (item: DropdownItem) => {
    const g = allGoals.find((m) => m.id == item.value)
    if (g) {
      handleShowEditGoal(g)
    }
  }

  const filteredGoals = filterGoals()

  return (
    <Box>
      <Box>
        {!summaryChart && (
          <>
            <Stack display={'flex'} direction={'row'} gap={2} alignItems={'center'} py={2}>
              <StaticAutoComplete options={goalsAutoComplete} onSelected={handleSelectGoal} placeholder={`search ${goalsAndTasks.length} goals`} />
              <Stack flexDirection='row' flexGrow={1} justifyContent='flex-end' alignContent={'flex-end'} alignItems={'flex-end'}>
                <GoalsMenu onShowCharts={handleShowCharts} onAddGoal={handleShowAddGoalForm} onRefresh={onRefresh} />
              </Stack>
            </Stack>
            <UserGoalsList data={filteredGoals} onShowEdit={handleShowEditGoal} />
          </>
        )}
      </Box>

      <Box py={2}>
        {summaryChart ? (
          <>
            <GoalsSummary barChart={summaryChart} goalTasks={goalsAndTasks} username={username} handleCloseSummary={handleCloseCharts} />
          </>
        ) : (
          <>
            {goalsAndTasks.length == 0 ? (
              <Box py={4}>
                <PrimaryButton text={`add a goal`} onClick={handleShowAddGoalForm}></PrimaryButton>
              </Box>
            ) : (
              <></>
            )}
          </>
        )}
        <FormDialog show={showAddGoalForm} title='add a new goal' onCancel={() => setShowAddGoalForm(false)}>
          <AddGoalForm goal={{}} onSubmit={handleAddGoal} />
        </FormDialog>
      </Box>
    </Box>
  )
}
export default UserGoalsDisplay
