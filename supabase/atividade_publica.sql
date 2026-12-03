-- =====================================================================
-- PASSO 1 (só leitura): descubra como seus dados estão gravados.
-- Rode no Supabase > SQL Editor e me envie o resultado de cada bloco.
-- =====================================================================
select status, count(*) from public.cotacoes group by status order by 2 desc;

select column_name, data_type
from information_schema.columns
where table_schema='public' and table_name='cotacoes';

select id, status, voo->>'origem' as origem, voo->>'destino' as destino
from public.cotacoes order by 1 desc limit 5;

select policyname, cmd, roles, qual from pg_policies where tablename='cotacoes';

-- =====================================================================
-- PASSO 2: só depois de conferir o passo 1 (ajuste os status/campos).
-- A visão expõe APENAS tipo + aeroporto de origem + aeroporto de destino.
-- Sem nome, telefone, valores ou datas.
-- =====================================================================
create or replace view public.atividade_publica as
select
  case when status in ('fechada','venda_fechada') then 'venda' else 'cotacao' end as tipo,
  upper(left(voo->>'origem', 3))  as origem_iata,
  upper(left(voo->>'destino', 3)) as destino_iata
from public.cotacoes
where status not in ('nao_fechada','cancelada')   -- ajuste conforme o passo 1
  and length(coalesce(voo->>'origem','')) >= 3
  and length(coalesce(voo->>'destino','')) >= 3
order by id desc
limit 80;

grant select on public.atividade_publica to anon;
