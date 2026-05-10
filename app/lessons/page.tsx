import Link from 'next/link'
import { AppShell } from '@/components/layout/AppShell'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { KoreanTag } from '@/components/shared/KoreanTag'
import { TeacherAvatar } from '@/components/shared/TeacherAvatar'
import { Plus, MessageSquare, ThumbsUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockLessons = [
  {
    id: '1',
    title: '시장 경제와 가격 결정 — 우리 동네 시장에서 배우기',
    grade: '고등학교 1학년',
    key_question: '시장에서 가격은 어떻게 결정될까? 공정한 가격이란 무엇인가?',
    value_tags: ['공정성', '경제적시민성'],
    teacher: { name: '김민준', avatar_url: null },
    feedback_count: 3,
    endorsed_count: 2,
    status: 'shared' as const,
  },
  {
    id: '2',
    title: '금융 리터러시와 현명한 소비',
    grade: '중학교 3학년',
    key_question: '현명한 소비란 무엇이며, 지속가능한 소비는 어떻게 실천할 수 있을까?',
    value_tags: ['지속가능성', '비판적사고'],
    teacher: { name: '이수연', avatar_url: null },
    feedback_count: 1,
    endorsed_count: 1,
    status: 'shared' as const,
  },
]

export default function LessonsPage() {
  return (
    <AppShell phase={2}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">수업 설계</h1>
            <p className="text-sm text-gray-500 mt-1">합의된 가치를 담은 경제수업을 함께 설계하고 공유해요.</p>
          </div>
          <Link href="/lessons/new" className={cn(buttonVariants(), 'bg-teal-600 hover:bg-teal-700 text-white')}>
            <Plus className="h-4 w-4 mr-1.5" /> 수업 설계하기
          </Link>
        </div>

        <div className="space-y-4">
          {mockLessons.map((l) => (
            <Card key={l.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <TeacherAvatar teacher={l.teacher} size="sm" />
                    <div>
                      <h2 className="text-base font-semibold text-gray-900 leading-snug">{l.title}</h2>
                      <p className="text-xs text-gray-400 mt-0.5">{l.grade} · {l.teacher.name} 선생님</p>
                    </div>
                  </div>
                  <Badge className="bg-teal-100 text-teal-700 shrink-0 border-0">공유됨</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <span className="font-medium text-gray-700">핵심 질문:</span> {l.key_question}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5 flex-wrap">
                    {l.value_tags.map((t) => <KoreanTag key={t} label={t} />)}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="h-3.5 w-3.5" /> {l.endorsed_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5" /> {l.feedback_count}
                    </span>
                    <Link
                      href={`/lessons/${l.id}`}
                      className={cn(buttonVariants({ size: 'sm', variant: 'ghost' }), 'text-teal-600 hover:text-teal-700 hover:bg-teal-50')}
                    >
                      보기 →
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
