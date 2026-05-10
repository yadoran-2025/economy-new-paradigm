import { cn } from '@/lib/utils'

const colorMap: Record<string, string> = {
  공정성: 'bg-blue-50 text-blue-700',
  지속가능성: 'bg-green-50 text-green-700',
  비판적사고: 'bg-purple-50 text-purple-700',
  경제적시민성: 'bg-orange-50 text-orange-700',
  협력: 'bg-teal-50 text-teal-700',
  창의성: 'bg-pink-50 text-pink-700',
}

export function KoreanTag({ label, className }: { label: string; className?: string }) {
  const color = colorMap[label] ?? 'bg-gray-100 text-gray-600'
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', color, className)}>
      {label}
    </span>
  )
}
