'use client'
import { ListItemIcon, ListItemText } from '@mui/material'
import React from 'react'
import ContextMenu, { ContextMenuItem } from './ContextMenu'
import { useRouter } from 'next/navigation'
import { AmplifyUser, userHasRole } from 'lib/backend/auth/userUtil'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import ContextMenuSignIn from './ContextMenuSignIn'
import ContextMenuSignOut from './ContextMenuSignOut'
import ContextMenuPortfolio from './ContextMenuPortfolio'
import ContextMenuDashboard from './ContextMenuDashboard'
import ContextMenuProfile from './ContextMenuProfile'
import ContextMenuAdmin from './ContextMenuAdmin'

const HeaderMenu = ({
  ticket,
  palette,
  onLogOutClick,
  onChangePalette,
}: {
  ticket: AmplifyUser | null
  palette: 'light' | 'dark'
  onLogOutClick: () => void
  onChangePalette: (palette: 'light' | 'dark') => void
}) => {
  const router = useRouter()
  const paletteMenuItem: ContextMenuItem = {
    item: (
      <>
        {palette === 'light' ? (
          <>
            <ListItemIcon>
              <DarkModeIcon fontSize='small' color='primary' />
            </ListItemIcon>
            <ListItemText primary='dark mode'></ListItemText>
          </>
        ) : (
          <>
            <ListItemIcon>
              <LightModeIcon fontSize='small' color='primary' />
            </ListItemIcon>
            <ListItemText primary='light mode'></ListItemText>
          </>
        )}
      </>
    ),
    fn: () => {
      onChangePalette(palette === 'dark' ? 'light' : 'dark')
    },
  }
  const loggedInMenu: ContextMenuItem[] = [
    // {
    //   item: <ContextMenuDashboard text='dashboard' />,
    //   fn: () => {
    //     router.push('/dashboard')
    //   },
    // },
    {
      item: <ContextMenuProfile />,
      fn: () => {
        router.push('/account/profile')
      },
    },
  ]
  const menuItems: ContextMenuItem[] = []

  if (ticket) {
    menuItems.push(...loggedInMenu)
    const isAdmin = userHasRole('Admin', ticket.roles)
    if (isAdmin) {
      menuItems.push({
        item: <ContextMenuAdmin />,
        fn: () => {
          router.push('/admin')
        },
      })
    }
    menuItems.push(paletteMenuItem)
    menuItems.push({
      item: <ContextMenuSignOut />,
      fn: () => onLogOutClick(),
    })
  } else {
    menuItems.push({
      item: <ContextMenuPortfolio text='dashboard' />,
      fn: () => {
        router.push('/dashboard')
      },
    })
    menuItems.push(paletteMenuItem)

    menuItems.push({
      item: <ContextMenuSignIn />,
      fn: () => router.push('/login'),
    })
  }

  return <ContextMenu items={menuItems} />
}

export default HeaderMenu
