import Link from 'next/link'
import { AppShell } from '@/components/layout/AppShell'
import { ActivityFeed } from '@/components/shared/ActivityFeed'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Lightbulb, BookOpen, FileText, ArrowRight, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function DashboardPage() {
  const stats = {
    proposals: 12,
    votingOpen: true,
    lessonsShared: 3,
    declarationProgress: 65,
    teacherCount: 8,
  }

  return (
    <AppShell phase={1}>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">대시보드</h1>
          <p className="text-sm text-gray-500 mt-1">함께 만드는 새로운 경제수업의 현황입니다.</p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg px-4 py-3">
          <Users className="h-4 w-4 text-indigo-500" />
          <span>현재 <strong className="text-gray-900">{stats.teacherCount}명</strong>의 선생님이 참여하고 있습니다.</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 가치 제안 현황 */}
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 pb-3">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <Lightbulb className="h-5 w-5 text-indigo-600" />
              </div>
              <CardTitle className="text-base">가치 제안 현황</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600">총 제안 수</span>
                  <strong className="text-indigo-700">{stats.proposals}개</strong>
                </div>
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${stats.votingOpen ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {stats.votingOpen ? '● 투표 진행 중' : '토론 중'}
                </span>
              </div>
              <Link href="/values" className={cn(buttonVariants({ size: 'sm' }), 'w-full bg-indigo-600 hover:bg-indigo-700 text-white justify-center')}>
                제안 목록 보기 <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Link>
            </CardContent>
          </Card>

          {/* 최근 수업 설계 */}
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 pb-3">
              <div className="p-2 bg-teal-50 rounded-lg">
                <BookOpen className="h-5 w-5 text-teal-600" />
              </div>
              <CardTitle className="text-base">최근 수업 설계</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-gray-600">
                <strong className="text-teal-700">{stats.lessonsShared}개</strong>의 수업이 공유되었습니다.
              </div>
              <RecentLessons />
              <Link href="/lessons" className={cn(buttonVariants({ size: 'sm', variant: 'outline' }), 'w-full justify-center')}>
                수업 목록 보기 <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Link>
            </CardContent>
          </Card>

          {/* 가치 선언 진행도 */}
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 pb-3">
              <div className="p-2 bg-amber-50 rounded-lg">
                <FileText className="h-5 w-5 text-amber-600" />
              </div>
              <CardTitle className="text-base">가치 선언 진행도</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">합의 완료</span>
                  <strong>{stats.declarationProgress}%</strong>
                </div>
                <Progress value={stats.declarationProgress} className="h-2" />
              </div>
              <p className="text-xs text-gray-500">투표 완료 후 진행자가 최종 확정합니다.</p>
              <Link href="/values/declaration" className={cn(buttonVariants({ size: 'sm', variant: 'outline' }), 'w-full justify-center')}>
                선언문 초안 보기
              </Link>
            </CardContent>
          </Card>

          {/* 팀 활동 피드 */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">팀 활동 피드</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityFeed />
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}

function RecentLessons() {
  const lessons = [
    { title: '시장 경제와 가격 결정', grade: '고등학교 1학년', teacher: '김' },
    { title: '금융 리터러시와 저축', grade: '중학교 3학년', teacher: '이' },
  ]
  if (lessons.length === 0) {
    return <p className="text-sm text-gray-400">아직 공유된 수업이 없습니다.</p>
  }
  return (
    <ul className="space-y-2">
      {lessons.map((l, i) => (
        <li key={i} className="text-sm border border-gray-100 rounded-lg px-3 py-2">
          <p className="font-medium text-gray-800 truncate">{l.title}</p>
          <p className="text-xs text-gray-400 mt-0.5">{l.grade} · {l.teacher}선생님</p>
        </li>
      ))}
    </ul>
  )
}
