import type { ComponentType, SVGProps } from 'react'
import { Link, useLocation } from 'react-router'
import { AlertIcon, NoticeIcon, ProfileIcon } from './icons'

type Tab = {
  to: string
  label: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  isActive: (pathname: string) => boolean
}

const TABS: Tab[] = [
  {
    to: '/',
    label: '공지',
    Icon: NoticeIcon,
    isActive: (path) => path === '/' || path.startsWith('/notices'),
  },
  { to: '/alerts', label: '알림', Icon: AlertIcon, isActive: (path) => path.startsWith('/alerts') },
  {
    to: '/profile',
    label: '내 조건',
    Icon: ProfileIcon,
    isActive: (path) => path.startsWith('/profile'),
  },
]

export default function TabBar() {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="주요 메뉴"
      className="sticky bottom-0 z-10 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-3">
        {TABS.map(({ to, label, Icon, isActive }) => {
          const active = isActive(pathname)
          return (
            <li key={to}>
              <Link
                to={to}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center gap-0.5 pt-2 pb-2.5 text-caption ${
                  active ? 'font-bold text-primary' : 'text-text-sub'
                }`}
              >
                <Icon />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
