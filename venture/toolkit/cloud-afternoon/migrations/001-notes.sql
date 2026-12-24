-- Run once, as the database owner. Made-up shops only.
create table notes (
  company_id text not null,
  body text not null
);

alter table notes enable row level security;
-- FORCE: the rules apply to the table's owner too.
alter table notes force row level security;

-- USING filters what can be read. WITH CHECK refuses writing another shop's row.
-- With no shop set, current_setting returns null, nothing matches, and nothing is shown.
create policy one_company on notes
  using (company_id = current_setting('app.company_id', true))
  with check (company_id = current_setting('app.company_id', true));

insert into notes (company_id, body) values
  ('shop-a', 'made-up note 1 for shop A'),
  ('shop-a', 'made-up note 2 for shop A'),
  ('shop-b', 'made-up note 1 for shop B');

-- The Worker's role: not the owner, no BYPASSRLS. It cannot log in until a password is set by hand.
create role worker_app nologin nobypassrls;
grant usage on schema public to worker_app;
grant select, insert on notes to worker_app;
