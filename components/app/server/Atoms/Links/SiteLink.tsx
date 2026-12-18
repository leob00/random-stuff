'use client'
import { Link, Typography, TypographyVariant } from '@mui/material'
import NLink from 'next/link'

const SiteLink = ({ text, href, variant = 'caption', camelcase = false }: { text: string; href: string; variant?: TypographyVariant; camelcase?: boolean }) => {
  return (
    <Link href={href} component={NLink} color='info'>
      <Typography color='info' variant={variant ?? 'caption'} style={{ textTransform: camelcase ? 'capitalize' : 'unset' }}>
        {text}
      </Typography>
    </Link>
  )
}

export default SiteLink
