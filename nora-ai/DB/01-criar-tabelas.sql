-- =====================================================================
-- Nora AI - caixa inteligente de medicamentos
-- Script de criação das tabelas (PostgreSQL 13 ou superior)
--
-- Substitui o que hoje o app guarda no localStorage do navegador:
--   nomeIdoso, idadeIdoso, sangue, peso, altura, plano, doencas, alergias,
--   contatoNome/Telefone, medicoNome/Telefone          -> idoso
--   caixaNora (código), configNora (pin, volume, modo)  -> caixa
--   configNora (nome, telefone, notificações)           -> cuidador / cuidador_caixa
--   manha, meio, noite, extra (comprimidos)             -> compartimento
--   agendaNora, medicamentos                            -> medicamento (+ horário e dia)
--   historicoCaixa, historicoRemedios                   -> evento_caixa
--   notificacoesNora                                    -> notificacao
--   historicoSOS                                        -> sos
--
-- Rodar uma vez num banco vazio:  psql -d nora -f 01-criar-tabelas.sql
-- Pode rodar de novo: usa IF NOT EXISTS.
-- =====================================================================

BEGIN;

-- ---------------------------------------------------------------------
-- Pessoa idosa que usa a caixa (tela Perfil)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS idoso (
    id                           BIGSERIAL PRIMARY KEY,
    nome                         VARCHAR(120) NOT NULL,
    data_nascimento              DATE,
    tipo_sanguineo               VARCHAR(3)
        CHECK (tipo_sanguineo IN ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
    peso_kg                      NUMERIC(5,2) CHECK (peso_kg > 0),
    altura_cm                    NUMERIC(5,2) CHECK (altura_cm > 0),
    plano_saude                  VARCHAR(80),
    doencas                      TEXT,
    alergias                     TEXT,
    contato_emergencia_nome      VARCHAR(120),
    contato_emergencia_telefone  VARCHAR(20),
    medico_nome                  VARCHAR(120),
    medico_telefone              VARCHAR(20),
    criado_em                    TIMESTAMPTZ NOT NULL DEFAULT now(),
    atualizado_em                TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
-- Cuidador (familiar ou profissional) que acompanha pelo app
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS cuidador (
    id            BIGSERIAL PRIMARY KEY,
    nome          VARCHAR(120) NOT NULL,
    telefone      VARCHAR(20),
    email         VARCHAR(160) UNIQUE,
    criado_em     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
-- Caixa inteligente (tela Conectar e Configurações)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS caixa (
    id             BIGSERIAL PRIMARY KEY,
    codigo         VARCHAR(20) NOT NULL UNIQUE,          -- ex.: NORA-1234-ABCD
    idoso_id       BIGINT REFERENCES idoso (id) ON DELETE SET NULL,
    pin            VARCHAR(10),
    volume         VARCHAR(12) NOT NULL DEFAULT 'medio'
        CHECK (volume IN ('alto','medio','baixo','silencioso')),
    modo_noturno   BOOLEAN NOT NULL DEFAULT FALSE,
    conectada_em   TIMESTAMPTZ,
    criado_em      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Quais cuidadores acompanham cada caixa e o que querem receber
CREATE TABLE IF NOT EXISTS cuidador_caixa (
    cuidador_id            BIGINT NOT NULL REFERENCES cuidador (id) ON DELETE CASCADE,
    caixa_id               BIGINT NOT NULL REFERENCES caixa (id) ON DELETE CASCADE,
    notif_medicamentos     BOOLEAN NOT NULL DEFAULT TRUE,
    notif_compartimentos   BOOLEAN NOT NULL DEFAULT TRUE,
    vinculado_em           TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (cuidador_id, caixa_id)
);

-- ---------------------------------------------------------------------
-- Compartimentos da caixa e quantos comprimidos há em cada um
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS compartimento (
    id               BIGSERIAL PRIMARY KEY,
    caixa_id         BIGINT NOT NULL REFERENCES caixa (id) ON DELETE CASCADE,
    nome             VARCHAR(10) NOT NULL
        CHECK (nome IN ('manha','meio','noite','extra')),
    quantidade       INTEGER NOT NULL DEFAULT 0 CHECK (quantidade >= 0),
    alerta_minimo    INTEGER NOT NULL DEFAULT 5 CHECK (alerta_minimo >= 0),
    atualizado_em    TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (caixa_id, nome)
);

-- ---------------------------------------------------------------------
-- Medicamentos da agenda (telas Agenda e Medicamentos)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS medicamento (
    id                BIGSERIAL PRIMARY KEY,
    idoso_id          BIGINT NOT NULL REFERENCES idoso (id) ON DELETE CASCADE,
    compartimento_id  BIGINT REFERENCES compartimento (id) ON DELETE SET NULL,
    nome              VARCHAR(120) NOT NULL,
    dose              VARCHAR(60) NOT NULL,                 -- ex.: 500 mg
    comprimidos_dose  INTEGER NOT NULL DEFAULT 1 CHECK (comprimidos_dose > 0),
    frequencia        VARCHAR(10) NOT NULL DEFAULT 'manual'
        CHECK (frequencia IN ('1','2','3','4','manual')),  -- vezes ao dia ou horários livres
    data_inicio       DATE NOT NULL DEFAULT CURRENT_DATE,
    duracao_dias      INTEGER CHECK (duracao_dias > 0),     -- NULL = uso contínuo
    ativo             BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em         TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Horários de cada medicamento (um por linha)
CREATE TABLE IF NOT EXISTS medicamento_horario (
    medicamento_id  BIGINT NOT NULL REFERENCES medicamento (id) ON DELETE CASCADE,
    horario         TIME NOT NULL,
    PRIMARY KEY (medicamento_id, horario)
);

-- Dias da semana de cada medicamento: 0 = domingo ... 6 = sábado
CREATE TABLE IF NOT EXISTS medicamento_dia (
    medicamento_id  BIGINT NOT NULL REFERENCES medicamento (id) ON DELETE CASCADE,
    dia_semana      SMALLINT NOT NULL CHECK (dia_semana BETWEEN 0 AND 6),
    PRIMARY KEY (medicamento_id, dia_semana)
);

-- ---------------------------------------------------------------------
-- Histórico da caixa: abertura, retirada, reposição e alertas
-- (telas Caixa, Histórico e Monitoramento)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS evento_caixa (
    id                BIGSERIAL PRIMARY KEY,
    caixa_id          BIGINT NOT NULL REFERENCES caixa (id) ON DELETE CASCADE,
    compartimento_id  BIGINT REFERENCES compartimento (id) ON DELETE SET NULL,
    medicamento_id    BIGINT REFERENCES medicamento (id) ON DELETE SET NULL,
    tipo              VARCHAR(12) NOT NULL
        CHECK (tipo IN ('abertura','retirada','reposicao','alerta','lembrete')),
    quantidade        INTEGER CHECK (quantidade > 0),
    emoji             VARCHAR(8),
    mensagem          VARCHAR(255) NOT NULL,
    ocorrido_em       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_evento_caixa_caixa_data
    ON evento_caixa (caixa_id, ocorrido_em DESC);

-- ---------------------------------------------------------------------
-- Central de notificações do cuidador
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notificacao (
    id            BIGSERIAL PRIMARY KEY,
    caixa_id      BIGINT NOT NULL REFERENCES caixa (id) ON DELETE CASCADE,
    cuidador_id   BIGINT REFERENCES cuidador (id) ON DELETE CASCADE,  -- NULL = todos
    icone         VARCHAR(8),
    titulo        VARCHAR(80) NOT NULL,
    mensagem      VARCHAR(255) NOT NULL,
    cor           VARCHAR(10) NOT NULL DEFAULT 'roxo'
        CHECK (cor IN ('roxo','amarelo','vermelho','verde')),
    lida          BOOLEAN NOT NULL DEFAULT FALSE,
    criada_em     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_notificacao_caixa_data
    ON notificacao (caixa_id, criada_em DESC);

-- ---------------------------------------------------------------------
-- Botão SOS (tela SOS)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS sos (
    id              BIGSERIAL PRIMARY KEY,
    idoso_id        BIGINT NOT NULL REFERENCES idoso (id) ON DELETE CASCADE,
    caixa_id        BIGINT REFERENCES caixa (id) ON DELETE SET NULL,
    acionado_em     TIMESTAMPTZ NOT NULL DEFAULT now(),
    atendido_em     TIMESTAMPTZ,
    atendido_por    BIGINT REFERENCES cuidador (id) ON DELETE SET NULL,
    observacao      TEXT,
    CHECK (atendido_em IS NULL OR atendido_em >= acionado_em)
);

-- ---------------------------------------------------------------------
-- Cria os 4 compartimentos sempre que uma caixa nova é cadastrada
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION criar_compartimentos_da_caixa()
RETURNS TRIGGER
LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO compartimento (caixa_id, nome)
    SELECT NEW.id, nome
    FROM unnest(ARRAY['manha','meio','noite','extra']) AS nome
    ON CONFLICT (caixa_id, nome) DO NOTHING;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_caixa_compartimentos ON caixa;
CREATE TRIGGER trg_caixa_compartimentos
    AFTER INSERT ON caixa
    FOR EACH ROW EXECUTE FUNCTION criar_compartimentos_da_caixa();

COMMIT;
