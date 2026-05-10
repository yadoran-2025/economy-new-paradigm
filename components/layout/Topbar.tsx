import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Phase } from '@/lib/types'

interface Props {
  phase: Phase
}

export function Topbar({ phase }: Props) {
  return (
    <header className="h-15 border-b border-gray-200 bg-white px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="text-base font-bold text-indigo-700 whitespace-nowrap">
          경제 수업 협력 플랫폼
        </Link>
      </div>

      {/* 단계 스테퍼 */}
      <div className="flex items-center gap-2 text-sm">
        <PhaseStep
          step={1}
          label="가치 합의"
          active={phase === 1}
          done={phase === 2}
          href="/values"
        />
        <ChevronRight className="h-4 w-4 text-gray-300" />
        <PhaseStep
          step={2}
          label="수업 설계"
          active={phase === 2}
          done={false}
          href="/lessons"
        />
      </div>

      <div className="w-40" /> {/* 우측 여백 균형용 */}
    </header>
  )
}

function PhaseStep({
  step,
  label,
  active,
  done,
  href,
}: {
  step: number
  label: string
  active: boolean
  done: boolean
  href: string
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
        active
          ? 'bg-indigo-600 text-white'
          : done
          ? 'bg-teal-50 text-teal-700'
          : 'text-gray-400 hover:text-gray-600'
      }`}
    >
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${
          active ? 'bg-white text-indigo-600' : done ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-500'
        }`}
      >
        {step}
      </span>
      {label}
    </Link>
  )
}
