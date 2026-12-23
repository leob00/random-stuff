'use server'

import { revalidatePath } from 'next/cache'

export async function revalidateSecretsPage() {
  revalidatePath('/personal/secrets')
}
