-- Limite de envios no BANCO (proteção que robôs não conseguem contornar pelo site).
-- Vale só para o visitante anônimo (o site). O CRM logado não é afetado.
-- Regras: no máximo 3 cotações com o mesmo WhatsApp em 10 minutos
--         e no máximo 60 cotações anônimas no total em 10 minutos.
create or replace function public.limitar_envios_anonimos()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  janela bigint := (extract(epoch from now()) * 1000)::bigint - 10 * 60 * 1000;
  wa_digitos text := regexp_replace(coalesce(new.cliente->>'wa',''), '\D', '', 'g');
begin
  if coalesce(auth.role(), '') <> 'anon' then
    return new;
  end if;

  if wa_digitos <> '' and (
    select count(*) from public.cotacoes
    where criado_em > janela
      and regexp_replace(coalesce(cliente->>'wa',''), '\D', '', 'g') = wa_digitos
  ) >= 3 then
    raise exception 'limite de envios atingido' using errcode = 'P0001';
  end if;

  if (select count(*) from public.cotacoes where criado_em > janela) >= 60 then
    raise exception 'limite de envios atingido' using errcode = 'P0001';
  end if;

  return new;
end $$;

drop trigger if exists trg_limitar_envios_anonimos on public.cotacoes;
create trigger trg_limitar_envios_anonimos
  before insert on public.cotacoes
  for each row execute function public.limitar_envios_anonimos();

-- Para desfazer:  drop trigger trg_limitar_envios_anonimos on public.cotacoes;
