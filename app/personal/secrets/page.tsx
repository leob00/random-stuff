import { Suspense } from 'react'
import { Box } from '@mui/material'
import PageHeader from 'components/Atoms/Containers/PageHeader'
import SecretsPage from './SecretsPage'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import { connection } from 'next/server'

export default async function Page() {
  await connection()
  return (
    <>
      <PageHeader text='Secrets' />
      <Box>
        <Suspense fallback={<ComponentLoader />}>
          <SecretsPage />
        </Suspense>
      </Box>
    </>
  )
}
