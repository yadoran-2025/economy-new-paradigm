import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Teacher } from '@/lib/types'
import { cn } from '@/lib/utils'

interface Props {
  teacher: Pick<Teacher, 'name' | 'avatar_url'>
  online?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizeClass = { sm: 'h-7 w-7 text-xs', md: 'h-9 w-9 text-sm', lg: 'h-11 w-11 text-base' }

export function TeacherAvatar({ teacher, online, size = 'md' }: Props) {
  const initials = teacher.name.slice(0, 2)
  return (
    <span className="relative inline-flex">
      <Avatar className={cn(sizeClass[size])}>
        <AvatarImage src={teacher.avatar_url ?? undefined} alt={teacher.name} />
        <AvatarFallback className="bg-indigo-100 text-indigo-700 font-medium">
          {initials}
        </AvatarFallback>
      </Avatar>
      {online && (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
      )}
    </span>
  )
}
