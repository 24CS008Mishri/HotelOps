-- Store resolution status so the dashboard can filter open escalations.
alter table frontdesk_escalations
  add column status text not null default 'open' check (status in ('open','resolved')),
  add column resolved_at timestamptz;

create index on frontdesk_escalations (status, created_at desc);
