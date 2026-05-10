'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, BookOpen, Lightbulb, User, Bell } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', label: '홈', icon: Home },
  { href: '/values', label: '가치 합의', icon: Lightbulb },
  { href: '/lessons', label: '수업 설계', icon: BookOpen },
  { href: '/workspace', label: '내 작업', icon: User },
  { href: '/notices', label: '공지사항', icon: Bell },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 shrink-0 border-r border-gray-200 bg-white flex flex-col h-full">
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-4 border-t border-gray-100">
        <p className="text-xs font-medium text-gray-400 mb-2">온라인 교사</p>
        <OnlineTeachers />
      </div>
    </aside>
  )
}

function OnlineTeachers() {
  // 실제 구현 시 Supabase Presence로 교체
  const mockTeachers = ['김', '이', '박']
  return (
    <div className="flex gap-1 flex-wrap">
      {mockTeachers.map((name, i) => (
        <span
          key={i}
          className="relative inline-flex items-center justify-center h-7 w-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-medium"
          title={`${name}선생님 (온라인)`}
        >
          {name}
          <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-green-500 ring-1 ring-white" />
        </span>
      ))}
    </div>
  )
}
