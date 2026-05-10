'use client'

import { formatRelative } from '@/lib/utils'

const eventLabel: Record<string, string> = {
  proposal_submitted: '가치를 제안했습니다',
  vote_cast: '안에 투표했습니다',
  comment_added: '댓글을 남겼습니다',
  lesson_shared: '수업을 공유했습니다',
  feedback_added: '피드백을 남겼습니다',
  declaration_published: '가치 선언문이 확정되었습니다',
}

const mockEvents = [
  { id: '1', type: 'proposal_submitted', actor: { name: '박지훈' }, created_at: new Date(Date.now() - 5 * 60000).toISOString() },
  { id: '2', type: 'vote_cast', actor: { name: '이수연' }, created_at: new Date(Date.now() - 12 * 60000).toISOString() },
  { id: '3', type: 'comment_added', actor: { name: '김민준' }, created_at: new Date(Date.now() - 30 * 60000).toISOString() },
  { id: '4', type: 'lesson_shared', actor: { name: '최예진' }, created_at: new Date(Date.now() - 2 * 3600000).toISOString() },
]

export function ActivityFeed() {
  // TODO: Supabase 연결 후 실시간 이벤트로 교체
  const events = mockEvents

  if (events.length === 0) {
    return <p className="text-sm text-gray-400 py-4 text-center">아직 활동이 없습니다.</p>
  }

  return (
    <ul className="space-y-3">
      {events.map((e) => (
        <li key={e.id} className="flex gap-2 text-sm">
          <span className="text-gray-400 shrink-0 mt-0.5">•</span>
          <span className="leading-relaxed text-gray-700">
            {e.actor ? (
              <strong className="font-medium text-gray-900">{e.actor.name} 선생님</strong>
            ) : null}
            {'이 '}
            {eventLabel[e.type] ?? e.type}
            <span className="ml-1 text-xs text-gray-400">{formatRelative(e.created_at)}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
