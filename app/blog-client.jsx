'use client'

import { Navbar, ThemeSwitch } from 'nextra-theme-blog'
import { Search } from 'nextra/components'

export function BlogShell({ pageMap }) {
  return (
    <>
      <Navbar pageMap={pageMap} />
      <ThemeSwitch />
      <Search />
    </>
  )
}
