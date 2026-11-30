'use client'

import { usePathname, useRouter as useNextRouter } from 'next/navigation'

export type UseRouterReturn = {
  navigateTo: (path: string) => void
  pathname: string
}

export const normalizePathname = (pathname: string): string =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

export const useRouter = (): UseRouterReturn => {
  const router = useNextRouter()
  const pathname = usePathname()

  const navigateTo = (path: string) => {
    router.push(path)
  }

  return { navigateTo, pathname: normalizePathname(pathname ?? '/') }
}
