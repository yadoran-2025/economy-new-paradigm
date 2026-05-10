'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // TODO: Supabase Auth signInWithOtp
    await new Promise((r) => setTimeout(r, 800))
    setSent(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 mb-2">
            <BookOpen className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">경제 수업 협력 플랫폼</h1>
          <p className="text-sm text-gray-500">사회 교사가 함께 만드는 새로운 경제수업</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {sent ? (
            <div className="text-center space-y-3">
              <div className="text-4xl">📬</div>
              <h2 className="font-semibold text-gray-900">이메일을 확인해주세요</h2>
              <p className="text-sm text-gray-500">
                <strong>{email}</strong>으로 로그인 링크를 보냈습니다.<br />
                링크를 클릭하면 바로 입장됩니다.
              </p>
              <button onClick={() => setSent(false)} className="text-sm text-indigo-600 hover:underline">
                다른 이메일로 시도하기
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-1">참여하기</h2>
                <p className="text-sm text-gray-500">이메일 링크로 간편하게 로그인합니다.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">이름</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 김민준"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">이메일</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="예: teacher@school.kr"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <Button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 mt-2">
                {loading ? '전송 중...' : '로그인 링크 받기'}
              </Button>

              <div className="pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => router.push('/dashboard')}
                  className="w-full text-xs text-gray-400 hover:text-gray-600 py-1"
                >
                  (개발용) 바로 대시보드로 →
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="text-xs text-center text-gray-400">
          참여 코드가 있는 교사 그룹 전용 플랫폼입니다.
        </p>
      </div>
    </div>
  )
}
