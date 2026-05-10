'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AppShell } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { KoreanTag } from '@/components/shared/KoreanTag'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const PRESET_TAGS = ['공정성', '지속가능성', '비판적사고', '경제적시민성', '협력', '창의성']

export default function ProposePage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [rationale, setRationale] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !rationale.trim()) return
    setSaving(true)
    // TODO: Supabase insert
    await new Promise((r) => setTimeout(r, 800))
    router.push('/values')
  }

  return (
    <AppShell phase={1}>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/values" className={cn(buttonVariants({ size: 'sm', variant: 'ghost' }))}>
            <ArrowLeft className="h-4 w-4 mr-1" /> 목록으로
          </Link>
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-900">가치 제안하기</h1>
          <p className="text-sm text-gray-500 mt-1">좋은 경제수업이 담아야 한다고 생각하는 핵심 가치를 제안해주세요. (최대 3개)</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">가치 이름 *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 경제적 시민성, 지속가능한 경제"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
              maxLength={30}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">제안 이유 *</label>
            <Textarea
              value={rationale}
              onChange={(e) => setRationale(e.target.value)}
              placeholder="이 가치가 왜 경제수업에서 중요한지 설명해주세요."
              className="min-h-32 text-sm leading-relaxed resize-none"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">관련 키워드 (선택)</label>
            <div className="flex flex-wrap gap-2">
              {PRESET_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {(title || rationale) && (
            <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-4 space-y-2">
              <p className="text-xs font-medium text-indigo-600">미리보기</p>
              <p className="font-semibold text-gray-900">{title || '(제목 없음)'}</p>
              <p className="text-sm text-gray-700 leading-relaxed">{rationale}</p>
              <div className="flex gap-1.5">
                {selectedTags.map((t) => <KoreanTag key={t} label={t} />)}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={saving || !title || !rationale} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              {saving ? '제출 중...' : '제안 제출하기'}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              취소
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  )
}
