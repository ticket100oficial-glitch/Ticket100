# 04 - CORE Reutilizável

O **CORE** é o alicerce central da **AI SaaS Factory**. Ele encapsula todas as funcionalidades estruturais que são necessárias para qualquer sistema SaaS, garantindo que os desenvolvedores foquem exclusivamente nas regras de negócio de seus módulos de domínio.

## 1. Arquitetura do CORE
O CORE é projetado de forma altamente modular e distribuído como uma biblioteca interna compartilhada entre os serviços ou embarcado como o módulo principal na aplicação monolítica/modular. Ele não deve ter acoplamento com regras de negócio de nenhuma vertical (ex: o CORE não sabe o que é um "Ingresso" ou uma "Consulta Médica").

```
┌────────────────────────────────────────────────────────────────────────┐
│                              SaaS CORE                                 │
├─────────────────┬───────────────────┬─────────────────┬────────────────┤
│  Multi-Tenancy  │  Auth & Identity  │ Billing Engine  │ Notifications  │
├─────────────────┼───────────────────┼─────────────────┼────────────────┤
│  Security Rules │ Audit Log & Telem │ Async Jobs/Que  │ Gateway de API │
└─────────────────┴───────────────────┴─────────────────┴────────────────┘
```

## 2. Componentes Críticos do CORE

### 2.1. Gestão de Multi-Tenancy (Multi-Inquilino)
O CORE gerencia o isolamento estrito de dados entre diferentes empresas ou inquilinos (Tenants):
- **Estratégia de Banco de Dados:** Banco de dados compartilhado com esquema compartilhado (*Shared Database, Shared Schema*). Cada tabela possui um campo `tenant_id`.
- **Isolamento via RLS (Row-Level Security):** O PostgreSQL é configurado para filtrar automaticamente todos os selects, updates e deletes com base no `tenant_id` ativo no contexto da requisição (obtido do cabeçalho HTTP ou JWT decodificado). Isso impede vazamentos de dados catastróficos por erro de código do desenvolvedor.
- **Middleware de Tenant:** Um interceptor extrai o identificador do tenant (via subdomínio ex: `cliente.seusite.com` ou cabeçalho `X-Tenant-ID`) e o define em uma variável local do escopo da requisição (*Asynchronous Local Storage*).

### 2.2. Autenticação e Gestão de Identidades (Auth)
- **Integração com Firebase Authentication:** Utilizado para fornecer registro, login, redefinição de senha, autenticação social (Google, Apple, etc.) e gerenciamento seguro de sessões.
- **Role-Based Access Control (RBAC):** Definição de papéis padrões (ex: `SUPER_ADMIN`, `TENANT_ADMIN`, `MANAGER`, `CUSTOMER`) vinculados às claims personalizadas do JWT.
- **Gestão de Convites:** Fluxo do CORE para convidar novos usuários para um Tenant específico com controle de expiração e permissões pré-definidas.

### 2.3. Motor de Faturamento Reutilizável (Billing Engine)
Qualquer SaaS de nossa fábrica precisará cobrar seus clientes (seja por assinaturas ou por uso):
- **Abstração de Gateway de Pagamento:** Interfaces comuns para gerenciar pagamentos via Pix, Cartão de Crédito e Boleto.
- **Integração nativa:** Stripe ou Asaas como gateways padrão.
- **Recorrência (SaaS Subscription):** Controle de planos, limites de uso por plano, faturamento recorrente, períodos de testes (*trial*) e suspensão automática por inadimplência.

### 2.4. Serviço de Notificações Unificado
- Centralizador para envio de comunicações transacionais via E-mail (SES / SendGrid), SMS (Twilio) e WhatsApp.
- Suporte a templates customizáveis por Tenant.
- Fila de processamento assíncrono para garantir resiliência e não bloquear o fluxo principal da requisição.

### 2.5. Trilha de Auditoria (Audit Log)
- Gravação automática de logs de segurança contendo: Quem fez, O que fez, Quando fez, IP de origem e Payload modificado.
- Atende a requisitos de conformidade regulatória (LGPD / GDPR).
- Armazenamento otimizado de logs históricos.
