'use client'

import { useState } from 'react'
import Link from 'next/link'
import { X, ArrowRight } from 'lucide-react'
import { Phase } from '@/lib/types'

interface Props {
  phase: Phase
  hasProposed?: boolean
}

export function PhaseBanner({ phase, hasProposed }: Props) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  const message =
    phase === 1
      ? hasProposed
        ? '가치 합의 단계입니다. 다른 교사의 제안에 댓글과 투표로 참여해주세요.'
        : '아직 가치를 제안하지 않으셨어요. 좋은 경제수업의 가치를 제안해주세요.'
      : '가치 선언이 확정되었습니다. 이제 수업을 설계해주세요!'

  const cta =
    phase === 1
      ? hasProposed
        ? { label: '제안 목록 보기', href: '/values' }
        : { label: '가치 제안하기', href: '/values/propose' }
      : { label: '수업 설계 시작', href: '/lessons/new' }

  const color = phase === 1 ? 'bg-indigo-50 border-indigo-200 text-indigo-800' : 'bg-teal-50 border-teal-200 text-teal-800'

  return (
    <div className={`flex items-center justify-between px-6 py-3 border-b text-sm ${color}`}>
      <span>{message}</span>
      <div className="flex items-center gap-3">
        <Link href={cta.href} className="flex items-center gap-1 font-medium hover:underline">
          {cta.label} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <button onClick={() => setDismissed(true)} className="opacity-60 hover:opacity-100">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
