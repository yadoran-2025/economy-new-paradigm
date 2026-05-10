import Link from 'next/link'
import { AppShell } from '@/components/layout/AppShell'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { KoreanTag } from '@/components/shared/KoreanTag'
import { TeacherAvatar } from '@/components/shared/TeacherAvatar'
import { Plus, ThumbsUp, MessageSquare, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockProposals = [
  {
    id: '1',
    title: '경제적 시민성',
    rationale: '경제 수업은 단순한 지식 전달을 넘어, 학생들이 경제적 문제를 비판적으로 사고하고 사회에 책임감 있는 시민으로 성장하도록 도와야 합니다.',
    tags: ['비판적사고', '경제적시민성'],
    teacher: { name: '김민준', avatar_url: null },
    vote_count: 7,
    comment_count: 4,
    status: 'submitted' as const,
  },
  {
    id: '2',
    title: '지속가능한 경제',
    rationale: '현재 세대의 필요를 충족하면서 미래 세대의 필요도 충족할 수 있는 지속가능한 경제 원리를 가르쳐야 합니다.',
    tags: ['지속가능성', '공정성'],
    teacher: { name: '이수연', avatar_url: null },
    vote_count: 5,
    comment_count: 2,
    status: 'submitted' as const,
  },
  {
    id: '3',
    title: '협력과 상생의 경제',
    rationale: '경쟁 중심의 경제관을 넘어 협력과 공동체 가치를 담은 경제수업이 필요합니다.',
    tags: ['협력', '공정성'],
    teacher: { name: '박지훈', avatar_url: null },
    vote_count: 4,
    comment_count: 6,
    status: 'submitted' as const,
  },
]

export default function ValuesPage() {
  return (
    <AppShell phase={1}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">가치 합의</h1>
            <p className="text-sm text-gray-500 mt-1">좋은 경제수업이 담아야 할 가치를 제안하고 함께 합의해요.</p>
          </div>
          <Link href="/values/propose" className={cn(buttonVariants(), 'bg-indigo-600 hover:bg-indigo-700 text-white')}>
            <Plus className="h-4 w-4 mr-1.5" /> 가치 제안하기
          </Link>
        </div>

        <div className="flex items-center gap-0 text-sm">
          {['1. 제안', '2. 토론', '3. 투표', '4. 확정'].map((step, i) => (
            <div key={i} className="flex items-center">
              <span className={`px-3 py-1.5 rounded-full font-medium ${i === 2 ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}>
                {step}
              </span>
              {i < 3 && <ChevronRight className="h-4 w-4 text-gray-300 mx-1" />}
            </div>
          ))}
          <span className="ml-3 text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">● 투표 진행 중</span>
        </div>

        <div className="space-y-4">
          {mockProposals.map((p) => (
            <Card key={p.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <TeacherAvatar teacher={p.teacher} size="sm" />
                    <div>
                      <h2 className="text-base font-semibold text-gray-900">{p.title}</h2>
                      <p className="text-xs text-gray-400 mt-0.5">{p.teacher.name} 선생님</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm shrink-0">
                    <span className="flex items-center gap-1 text-indigo-600 font-medium">
                      <ThumbsUp className="h-3.5 w-3.5" /> {p.vote_count}
                    </span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <MessageSquare className="h-3.5 w-3.5" /> {p.comment_count}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-700 leading-relaxed line-clamp-2">{p.rationale}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5 flex-wrap">
                    {p.tags.map((t) => <KoreanTag key={t} label={t} />)}
                  </div>
                  <Link
                    href={`/values/${p.id}`}
                    className={cn(buttonVariants({ size: 'sm', variant: 'ghost' }), 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50')}
                  >
                    자세히 보기 →
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
