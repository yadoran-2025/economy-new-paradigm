export type TeacherRole = 'teacher' | 'facilitator'
export type ProposalStatus = 'draft' | 'submitted' | 'merged' | 'finalized'
export type CommentType = 'agree' | 'amend' | 'question'
export type DeclarationStatus = 'draft' | 'published'
export type LessonStatus = 'draft' | 'shared'

export interface Teacher {
  id: string
  name: string
  email: string
  avatar_url: string | null
  role: TeacherRole
  created_at: string
}

export interface ValueProposal {
  id: string
  teacher_id: string
  title: string
  rationale: string
  tags: string[]
  status: ProposalStatus
  merged_into: string | null
  created_at: string
  updated_at: string
  teacher?: Teacher
  vote_count?: number
  comment_count?: number
  my_vote?: boolean
}

export interface ProposalComment {
  id: string
  proposal_id: string
  teacher_id: string
  type: CommentType
  body: string
  created_at: string
  teacher?: Teacher
}

export interface Vote {
  id: string
  proposal_id: string
  teacher_id: string
  weight: number
  created_at: string
}

export interface DeclaredValue {
  title: string
  rationale: string
  source_proposal_id: string
}

export interface ValueDeclaration {
  id: string
  version: number
  values: DeclaredValue[]
  status: DeclarationStatus
  finalized_at: string | null
  finalized_by: string | null
  created_at: string
}

export interface LessonBlock {
  id: string
  phase: '도입' | '전개' | '정리'
  content: string
  duration_min: number
}

export interface LessonPlan {
  id: string
  teacher_id: string
  title: string
  grade: string
  key_question: string
  objectives: string
  flow: LessonBlock[]
  assessment: string
  notes: string
  value_ids: string[]
  status: LessonStatus
  created_at: string
  updated_at: string
  teacher?: Teacher
  feedback_count?: number
  endorsed_count?: number
}

export interface LessonFeedback {
  id: string
  lesson_id: string
  teacher_id: string
  strengths: string
  improvements: string
  questions: string
  endorsed: boolean
  created_at: string
  teacher?: Teacher
}

export interface ActivityEvent {
  id: string
  type: string
  actor_id: string | null
  target_id: string | null
  payload: Record<string, unknown>
  created_at: string
  actor?: Teacher
}

export type Phase = 1 | 2

export interface PlatformState {
  phase: Phase
  declaration: ValueDeclaration | null
}
