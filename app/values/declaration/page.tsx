import { AppShell } from '@/components/layout/AppShell'
import { buttonVariants } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Download, Lock } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const mockDeclaration = {
  status: 'draft' as const,
  version: 1,
  values: [
    {
      title: '경제적 시민성',
      rationale: '경제 수업은 단순한 지식 전달을 넘어, 학생들이 경제적 문제를 비판적으로 사고하고 사회에 책임감 있는 시민으로 성장하도록 도와야 합니다.',
    },
    {
      title: '지속가능한 경제',
      rationale: '현재 세대의 필요를 충족하면서 미래 세대의 필요도 충족할 수 있는 지속가능한 경제 원리를 학생들에게 가르쳐야 합니다.',
    },
    {
      title: '협력과 상생',
      rationale: '경쟁 중심의 경제관을 넘어 협력과 공동체 가치를 경제 현상과 연결하여 가르쳐야 합니다.',
    },
  ],
}

export default function DeclarationPage() {
  const isDraft = mockDeclaration.status === 'draft'

  return (
    <AppShell phase={1}>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/values" className={cn(buttonVariants({ size: 'sm', variant: 'ghost' }))}>
            <ArrowLeft className="h-4 w-4 mr-1" /> 가치 목록
          </Link>
        </div>

        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-900">가치 선언문</h1>
              <Badge variant={isDraft ? 'secondary' : 'default'} className={isDraft ? '' : 'bg-teal-600'}>
                {isDraft ? '초안' : '확정'}
              </Badge>
            </div>
            <p className="text-sm text-gray-500">우리가 함께 합의한 좋은 경제수업의 핵심 가치입니다.</p>
          </div>
          {!isDraft && (
            <Link href="#" className={cn(buttonVariants({ size: 'sm', variant: 'outline' }))}>
              <Download className="h-4 w-4 mr-1.5" /> PDF 저장
            </Link>
          )}
        </div>

        <div
          className="border border-gray-200 rounded-xl p-8 space-y-6 print:border-none"
          style={{ background: '#FAFAF7' }}
        >
          <div className="text-center space-y-1 pb-4 border-b border-gray-200">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">경제 수업 협력 선언</p>
            <h2 className="text-lg font-bold text-gray-900">우리가 추구하는 경제수업의 가치</h2>
          </div>

          <ol className="space-y-6">
            {mockDeclaration.values.map((v, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white text-sm font-bold">
                  {i + 1}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-semibold text-gray-900">{v.title}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{v.rationale}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {isDraft && (
          <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
            <Lock className="h-4 w-4 shrink-0" />
            <span>투표 완료 후 진행자가 최종 확정하면 선언문이 잠금됩니다.</span>
          </div>
        )}
      </div>
    </AppShell>
  )
}
