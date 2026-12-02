-- Função que executa qualquer SQL pela API do Supabase, só para usuário logado.
-- Usar SOMENTE no projeto Supabase de laboratório do próprio aluno.
-- Nunca criar em banco compartilhado ou de produção: quem está logado pode tudo.
-- No projeto: desligar "Allow new users to sign up" (Authentication) e criar o usuário pelo painel.
-- Chamada no front (depois do login):
--   supabase.rpc('executa_sql_autenticado', { p_sql: 'select * from produto' })

create or replace function public.executa_sql_autenticado(p_sql text)
returns jsonb
language plpgsql
security definer            -- roda como dono do banco: pode criar tabela, função etc.
set search_path = public
as $$
declare
  v_sql       text;
  v_comando   text;
  v_dados     jsonb;
  v_linhas    bigint;
begin
  -- 1. Só usuário logado
  if auth.uid() is null then
    raise exception 'É preciso estar autenticado para executar SQL.'
      using errcode = '28000';
  end if;

  -- 2. Limpa o texto: tira espaços e o ";" final
  v_sql := regexp_replace(trim(coalesce(p_sql, '')), ';\s*$', '');
  if v_sql = '' then
    raise exception 'O SQL está vazio.';
  end if;

  v_comando := lower(split_part(v_sql, ' ', 1));

  -- 3. Consulta: devolve as linhas em JSON
  if v_comando in ('select', 'with') then
    execute format(
      'select coalesce(jsonb_agg(t), ''[]''::jsonb) from (%s) t', v_sql
    ) into v_dados;

    return jsonb_build_object(
      'tipo',   'consulta',
      'linhas', jsonb_array_length(v_dados),
      'dados',  v_dados
    );
  end if;

  -- 4. Comando (create, insert, update, delete, alter...): devolve linhas afetadas
  execute v_sql;
  get diagnostics v_linhas = row_count;

  return jsonb_build_object(
    'tipo',            'comando',
    'comando',         v_comando,
    'linhas_afetadas', v_linhas
  );
end;
$$;

-- Ninguém sem login executa; só o papel authenticated
revoke all on function public.executa_sql_autenticado(text) from public, anon;
grant execute on function public.executa_sql_autenticado(text) to authenticated;
