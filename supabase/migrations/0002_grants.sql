-- Table access for RecordDigest. Row-level security still limits users to their own rows.
grant usage on schema public to authenticated, service_role;
grant select on public.rd_profiles, public.rd_usage_events, public.rd_subscriptions to authenticated;
grant update (full_name, firm_name) on public.rd_profiles to authenticated;
grant select, insert, update, delete on public.rd_matters, public.rd_documents, public.rd_analyses,
  public.rd_messages, public.rd_liens, public.rd_leads to authenticated;
grant all on public.rd_profiles, public.rd_matters, public.rd_documents, public.rd_analyses, public.rd_messages,
  public.rd_liens, public.rd_leads, public.rd_usage_events, public.rd_subscriptions to service_role;
notify pgrst, 'reload schema';
