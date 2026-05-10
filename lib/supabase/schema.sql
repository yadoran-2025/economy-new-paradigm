-- 경제수업 협력 플랫폼 데이터베이스 스키마

-- 교사 프로필 테이블
create table if not exists teachers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  avatar_url text,
  role text not null default 'teacher' check (role in ('teacher', 'facilitator')),
  created_at timestamptz not null default now()
);

-- 가치 제안 테이블
create table if not exists value_proposals (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references teachers(id) on delete cascade,
  title text not null,
  rationale text not null,
  tags text[] not null default '{}',
  status text not null default 'submitted' check (status in ('draft', 'submitted', 'merged', 'finalized')),
  merged_into uuid references value_proposals(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 교사별 제안 최대 3개 제한
create or replace function check_proposal_limit()
returns trigger as $$
begin
  if (select count(*) from value_proposals where teacher_id = new.teacher_id and status != 'merged') >= 3 then
    raise exception '교사별 최대 3개까지 제안할 수 있습니다.';
  end if;
  return new;
end;
$$ language plpgsql;

create trigger proposal_limit_trigger
  before insert on value_proposals
  for each row execute function check_proposal_limit();

-- 댓글 테이블
create table if not exists proposal_comments (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid not null references value_proposals(id) on delete cascade,
  teacher_id uuid not null references teachers(id) on delete cascade,
  type text not null check (type in ('agree', 'amend', 'question')),
  body text not null,
  created_at timestamptz not null default now()
);

-- 투표 테이블
create table if not exists votes (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid not null references value_proposals(id) on delete cascade,
  teacher_id uuid not null references teachers(id) on delete cascade,
  weight int not null default 1 check (weight > 0),
  created_at timestamptz not null default now(),
  unique(proposal_id, teacher_id)
);

-- 가치 선언문 테이블 (싱글톤)
create table if not exists value_declaration (
  id uuid primary key default gen_random_uuid(),
  version int not null default 1,
  values jsonb not null default '[]',
  status text not null default 'draft' check (status in ('draft', 'published')),
  finalized_at timestamptz,
  finalized_by uuid references teachers(id),
  created_at timestamptz not null default now()
);

-- 수업 설계 테이블
create table if not exists lesson_plans (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references teachers(id) on delete cascade,
  title text not null,
  grade text not null default '',
  key_question text not null default '',
  objectives text not null default '',
  flow jsonb not null default '[]',
  assessment text not null default '',
  notes text not null default '',
  value_ids uuid[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'shared')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 수업 피드백 테이블
create table if not exists lesson_feedback (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references lesson_plans(id) on delete cascade,
  teacher_id uuid not null references teachers(id) on delete cascade,
  strengths text not null default '',
  improvements text not null default '',
  questions text not null default '',
  endorsed boolean not null default false,
  created_at timestamptz not null default now(),
  unique(lesson_id, teacher_id)
);

-- 활동 이벤트 테이블 (실시간 피드용)
create table if not exists activity_events (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  actor_id uuid references teachers(id) on delete set null,
  target_id uuid,
  payload jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- updated_at 자동 갱신 함수
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_proposals_updated_at
  before update on value_proposals
  for each row execute function update_updated_at();

create trigger update_lessons_updated_at
  before update on lesson_plans
  for each row execute function update_updated_at();

-- RLS 정책
alter table teachers enable row level security;
alter table value_proposals enable row level security;
alter table proposal_comments enable row level security;
alter table votes enable row level security;
alter table value_declaration enable row level security;
alter table lesson_plans enable row level security;
alter table lesson_feedback enable row level security;
alter table activity_events enable row level security;

-- 인증된 사용자는 모든 데이터 읽기 가능
create policy "authenticated read teachers" on teachers for select to authenticated using (true);
create policy "authenticated read proposals" on value_proposals for select to authenticated using (true);
create policy "authenticated read comments" on proposal_comments for select to authenticated using (true);
create policy "authenticated read votes" on votes for select to authenticated using (true);
create policy "authenticated read declaration" on value_declaration for select to authenticated using (true);
create policy "authenticated read lessons" on lesson_plans for select to authenticated using (true);
create policy "authenticated read feedback" on lesson_feedback for select to authenticated using (true);
create policy "authenticated read events" on activity_events for select to authenticated using (true);

-- 본인 데이터 수정
create policy "own teacher update" on teachers for update to authenticated using (auth.uid() = id);
create policy "own proposal insert" on value_proposals for insert to authenticated with check (auth.uid() = teacher_id);
create policy "own proposal update" on value_proposals for update to authenticated using (auth.uid() = teacher_id);
create policy "own comment insert" on proposal_comments for insert to authenticated with check (auth.uid() = teacher_id);
create policy "own vote insert" on votes for insert to authenticated with check (auth.uid() = teacher_id);
create policy "own vote delete" on votes for delete to authenticated using (auth.uid() = teacher_id);
create policy "own lesson insert" on lesson_plans for insert to authenticated with check (auth.uid() = teacher_id);
create policy "own lesson update" on lesson_plans for update to authenticated using (auth.uid() = teacher_id);
create policy "own feedback insert" on lesson_feedback for insert to authenticated with check (auth.uid() = teacher_id);
create policy "own feedback update" on lesson_feedback for update to authenticated using (auth.uid() = teacher_id);
create policy "events insert" on activity_events for insert to authenticated with check (auth.uid() = actor_id);

-- 진행자만 선언문 관리 가능
create policy "facilitator declaration" on value_declaration for all to authenticated
  using ((select role from teachers where id = auth.uid()) = 'facilitator')
  with check ((select role from teachers where id = auth.uid()) = 'facilitator');

-- 자동 교사 프로필 생성
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into teachers (id, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
