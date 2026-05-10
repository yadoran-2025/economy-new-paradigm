'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AppShell } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const GRADE_OPTIONS = ['중학교 1학년', '중학교 2학년', '중학교 3학년', '고등학교 1학년', '고등학교 2학년', '고등학교 3학년']

const DECLARED_VALUES = [
  { id: '1', title: '경제적 시민성' },
  { id: '2', title: '지속가능한 경제' },
  { id: '3', title: '협력과 상생' },
]

type BlockPhase = '도입' | '전개' | '정리'

interface Block {
  id: string
  phase: BlockPhase
  content: string
  duration_min: number
}

export default function NewLessonPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    title: '',
    grade: '',
    key_question: '',
    objectives: '',
    assessment: '',
  })
  const [selectedValues, setSelectedValues] = useState<string[]>([])
  const [blocks, setBlocks] = useState<Block[]>([
    { id: '1', phase: '도입', content: '', duration_min: 10 },
    { id: '2', phase: '전개', content: '', duration_min: 30 },
    { id: '3', phase: '정리', content: '', duration_min: 10 },
  ])
  const [saving, setSaving] = useState(false)

  function toggleValue(id: string) {
    setSelectedValues((prev) => prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id])
  }

  function updateBlock(id: string, field: keyof Block, value: string | number) {
    setBlocks((prev) => prev.map((b) => b.id === id ? { ...b, [field]: value } : b))
  }

  function addBlock() {
    setBlocks((prev) => [...prev, { id: Date.now().toString(), phase: '전개', content: '', duration_min: 10 }])
  }

  function removeBlock(id: string) {
    setBlocks((prev) => prev.filter((b) => b.id !== id))
  }

  async function handleSave() {
    setSaving(true)
    // TODO: Supabase insert
    await new Promise((r) => setTimeout(r, 600))
    router.push('/lessons')
  }

  const totalMin = blocks.reduce((s, b) => s + b.duration_min, 0)
  const coverage = DECLARED_VALUES.filter((v) => selectedValues.includes(v.id))

  return (
    <AppShell phase={2}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/lessons" className={cn(buttonVariants({ size: 'sm', variant: 'ghost' }))}>
            <ArrowLeft className="h-4 w-4 mr-1" /> 목록으로
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 편집기 (좌측 2/3) */}
          <div className="lg:col-span-2 space-y-5">
            <h1 className="text-xl font-bold text-gray-900">수업 설계하기</h1>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">수업 제목 *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="예: 시장 경제와 가격 결정 — 우리 동네 시장에서 배우기"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">학년</label>
              <select
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">선택하세요</option>
                {GRADE_OPTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">핵심 질문 *</label>
              <input
                type="text"
                value={form.key_question}
                onChange={(e) => setForm({ ...form, key_question: e.target.value })}
                placeholder="예: 시장에서 가격은 어떻게 결정될까? 공정한 가격이란 무엇인가?"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">수업 목표</label>
              <Textarea
                value={form.objectives}
                onChange={(e) => setForm({ ...form, objectives: e.target.value })}
                placeholder="수업이 끝났을 때 학생들이 할 수 있는 것을 작성하세요."
                className="text-sm leading-relaxed resize-none min-h-20"
              />
            </div>

            {/* 수업 흐름 블록 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">수업 흐름</label>
                <span className="text-xs text-gray-400">총 {totalMin}분</span>
              </div>
              <div className="space-y-3">
                {blocks.map((block) => (
                  <div key={block.id} className="border border-gray-200 rounded-lg p-3 space-y-2 bg-white">
                    <div className="flex items-center gap-2">
                      <select
                        value={block.phase}
                        onChange={(e) => updateBlock(block.id, 'phase', e.target.value)}
                        className={`text-xs font-medium rounded-full px-2.5 py-1 border-0 cursor-pointer ${
                          block.phase === '도입' ? 'bg-blue-100 text-blue-700' :
                          block.phase === '전개' ? 'bg-teal-100 text-teal-700' :
                          'bg-purple-100 text-purple-700'
                        }`}
                      >
                        <option value="도입">도입</option>
                        <option value="전개">전개</option>
                        <option value="정리">정리</option>
                      </select>
                      <input
                        type="number"
                        value={block.duration_min}
                        onChange={(e) => updateBlock(block.id, 'duration_min', Number(e.target.value))}
                        className="w-16 border border-gray-200 rounded px-2 py-1 text-xs text-center"
                        min={1}
                      />
                      <span className="text-xs text-gray-400">분</span>
                      <button onClick={() => removeBlock(block.id)} className="ml-auto text-gray-300 hover:text-red-400">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <Textarea
                      value={block.content}
                      onChange={(e) => updateBlock(block.id, 'content', e.target.value)}
                      placeholder="이 단계에서 진행할 활동과 내용을 작성하세요."
                      className="text-sm leading-relaxed resize-none min-h-16 border-0 bg-gray-50 focus:bg-white"
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addBlock}
                className="w-full border border-dashed border-gray-300 rounded-lg py-2 text-sm text-gray-400 hover:text-gray-600 hover:border-gray-400 flex items-center justify-center gap-1"
              >
                <Plus className="h-3.5 w-3.5" /> 블록 추가
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">평가 방법</label>
              <Textarea
                value={form.assessment}
                onChange={(e) => setForm({ ...form, assessment: e.target.value })}
                placeholder="어떻게 학생의 배움을 확인할 건가요?"
                className="text-sm leading-relaxed resize-none min-h-16"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleSave}
                disabled={saving || !form.title}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                공유하기
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving}
                variant="outline"
              >
                <Save className="h-4 w-4 mr-1.5" /> 임시 저장
              </Button>
            </div>
          </div>

          {/* 가치 선언문 사이드바 (우측 1/3) */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-4">
              <div className="border border-indigo-200 rounded-xl p-4 bg-indigo-50 space-y-3">
                <h3 className="text-sm font-semibold text-indigo-800">우리가 합의한 가치</h3>
                <p className="text-xs text-indigo-600">수업이 담는 가치에 체크하세요.</p>
                <div className="space-y-2">
                  {DECLARED_VALUES.map((v) => (
                    <label key={v.id} className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedValues.includes(v.id)}
                        onChange={() => toggleValue(v.id)}
                        className="mt-0.5 h-4 w-4 rounded border-indigo-300 text-indigo-600"
                      />
                      <span className="text-sm text-indigo-900 font-medium leading-snug">{v.title}</span>
                    </label>
                  ))}
                </div>

                <div className="pt-2 border-t border-indigo-200">
                  <div className="flex justify-between text-xs text-indigo-700 mb-1.5">
                    <span>가치 반영도</span>
                    <span>{coverage.length}/{DECLARED_VALUES.length}</span>
                  </div>
                  <div className="h-2 rounded-full bg-indigo-100 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all"
                      style={{ width: `${(coverage.length / DECLARED_VALUES.length) * 100}%` }}
                    />
                  </div>
                  {coverage.length < DECLARED_VALUES.length && (
                    <p className="text-xs text-indigo-500 mt-1.5">
                      미반영: {DECLARED_VALUES.filter((v) => !selectedValues.includes(v.id)).map((v) => v.title).join(', ')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
