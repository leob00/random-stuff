import { Suspense } from 'react'
import { Box } from '@mui/material'
import PageHeader from 'components/Atoms/Containers/PageHeader'
import BackdropLoader from 'components/Atoms/Loaders/BackdropLoader'
import PinEntry from './PinEntry'
import { connection } from 'next/server'

export default async function Page() {
  await connection()
  return (
    <>
      <PageHeader text='Secrets' />
      <Box>
        <Suspense fallback={<BackdropLoader />}>
          <PinEntry />
        </Suspense>
      </Box>
    </>
  )
}
