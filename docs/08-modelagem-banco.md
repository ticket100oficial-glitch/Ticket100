# 08 - Modelagem de Banco de Dados

Este documento estabelece as estratégias de modelagem de dados no banco de dados relacional **PostgreSQL** para a **AI SaaS Factory**, com ênfase especial na implementação de **Multi-Tenancy** e performance para a vertical de **Ingressos**.

## 1. Estratégia de Isolamento de Tenants
Escolhemos o padrão de **Banco de Dados Compartilhado com Esquema Compartilhado (Shared Database, Shared Schema)**.

### Por que esta escolha?
- **Economia Absurda de Recursos:** Ideal para hospedagem barata serverless (Cloud SQL ou bases gerenciadas pequenas). Não há necessidade de gerenciar milhares de conexões ao banco ou manter múltiplos servidores ativos.
- **Simplicidade de Manutenção:** Atualizar a estrutura do banco (migrações) ocorre uma única vez e afeta todos os clientes instantaneamente.

### Como garantir que o Cliente A não acesse dados do Cliente B?
1. **Obrigatoriedade de Campo:** Todas as tabelas que possuem dados isolados por cliente **devem** conter a coluna `tenant_id` do tipo `UUID`.
2. **Row-Level Security (RLS) do PostgreSQL:** O Postgres possui RLS nativo. Ativamos a política para filtrar todas as operações com base no tenant ativo em cada sessão ou transação.

```sql
-- Ativando RLS para a tabela de eventos
ALTER TABLE eventos ENABLE ROW LEVEL SECURITY;

-- Criando a política de isolamento baseada em variável de contexto da transação
CREATE POLICY tenant_isolation_policy ON eventos
  USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
```

Durante a abertura da conexão em uma requisição, o driver executa a query rápida de contexto: `SET LOCAL app.current_tenant_id = 'uuid-do-tenant';`. Deste momento em diante, qualquer select do desenvolvedor `SELECT * FROM eventos;` receberá automaticamente apenas os dados daquele tenant específico de forma transparente e 100% segura.

## 2. Schema de Banco de Dados - Tabelas do CORE

### 2.1. Tabela: `tenants`
```sql
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL, -- ex: 'ingresso-vip'
    plano VARCHAR(50) NOT NULL DEFAULT 'FREE', -- FREE, PRO, ENTERPRISE
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE', -- ACTIVE, SUSPENDED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2.2. Tabela: `usuarios`
```sql
CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    firebase_uid VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'CUSTOMER', -- SUPER_ADMIN, TENANT_ADMIN, CUSTOMER
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2.3. Tabela: `tenant_usuarios` (Relação N:N para multi-tenant associativo)
```sql
CREATE TABLE tenant_usuarios (
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    role VARCHAR(50) NOT NULL DEFAULT 'MEMBER', -- OWNER, ADMIN, MEMBER
    PRIMARY KEY (tenant_id, usuario_id)
);
```

## 3. Schema de Banco de Dados - Tabelas do Módulo de Ingressos

### 3.1. Tabela: `eventos` (Vinculado ao Tenant)
```sql
CREATE TABLE eventos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    localizacao VARCHAR(255),
    data_inicio TIMESTAMP WITH TIME ZONE NOT NULL,
    data_fim TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'DRAFT', -- DRAFT, PUBLISHED, CANCELLED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 3.2. Tabela: `ingressos_lotes`
```sql
CREATE TABLE ingressos_lotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    evento_id UUID NOT NULL REFERENCES eventos(id) ON DELETE CASCADE,
    nome VARCHAR(100) NOT NULL,
    preco_centavos INTEGER NOT NULL, -- Preço em centavos para evitar ponto flutuante
    quantidade_total INTEGER NOT NULL,
    quantidade_vendida INTEGER NOT NULL DEFAULT 0,
    data_inicio TIMESTAMP WITH TIME ZONE NOT NULL,
    data_fim TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 3.3. Tabela: `vendas` (Faturamento / Checkout)
```sql
CREATE TABLE vendas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id),
    usuario_id UUID NOT NULL REFERENCES usuarios(id),
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, APPROVED, CANCELLED, REFUNDED
    valor_total_centavos INTEGER NOT NULL,
    gateway_transaction_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 3.4. Tabela: `ingressos_emitidos` (Os bilhetes com QR Code)
```sql
CREATE TABLE ingressos_emitidos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    venda_id UUID NOT NULL REFERENCES vendas(id) ON DELETE CASCADE,
    lote_id UUID NOT NULL REFERENCES ingressos_lotes(id),
    codigo_verificador VARCHAR(255) UNIQUE NOT NULL, -- Código criptografado do QR Code
    status VARCHAR(50) NOT NULL DEFAULT 'UNUSED', -- UNUSED, USED, CANCELLED
    utilizado_em TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

## 4. Estratégia de Índices para Performance
Consultas rápidas são vitais em venda de ingressos durante virada de lotes:
- **Índice composto em Eventos:** `CREATE INDEX idx_eventos_tenant_status ON eventos(tenant_id, status);`
- **Índice composto em Ingressos Lotes:** `CREATE INDEX idx_lotes_evento_datas ON ingressos_lotes(evento_id, data_inicio, data_fim);`
- **Índice de QR Code:** `CREATE UNIQUE INDEX idx_ingresso_codigo_verificador ON ingressos_emitidos(codigo_verificador);`
- **Índice para RLS:** Garanta que todas as chaves estrangeiras `tenant_id` possuam índices de alta velocidade para não degradar o RLS.
