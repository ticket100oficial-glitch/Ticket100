# 11 - Roadmap e Planejamento de Lançamento

Este documento apresenta o planejamento estratégico e fases de entrega prioritárias da plataforma **AI SaaS Factory**, divididas com foco em colocar no mercado primeiro o MVP da **Vertical de Ingressos** e sedimentar a estrutura do **CORE reutilizável**.

## 1. Visão Geral do Cronograma

```
Fase 1: Alinhamento e Core Base ──> Fase 2: MVP Ingressos ──> Fase 3: Lançamento & Expansão
- Arquitetura do Banco          - Cadastro de Eventos       - Cobrança recorrente (SaaS)
- Autenticação e RLS            - Checkout e Venda (Pix)    - CRM Integrado
- Isolamento de Multi-Tenant    - QR Codes e Check-in APP   - ERP Básico Finanças
```

---

## 2. Detalhes das Fases de Entrega

### FASE 1: Fundação & CORE de Alta Performance (Tempo estimado: 3 semanas)
O objetivo desta fase é criar a base reutilizável indestrutível sobre a qual todos os outros produtos serão construídos.
- **Marco 1:** Setup de banco de dados PostgreSQL com ativação nativa do Row-Level Security (RLS) e estruturação do isolamento de inquilinos (Tenants).
- **Marco 2:** Setup da autenticação integrada via Firebase Auth, implementando o mapeamento de JWT e Roles customizadas de segurança no backend.
- **Marco 3:** Desenvolvimento do middleware/interceptor global do CORE para identificação dinâmica do Tenant via cabeçalhos HTTP/Subdomínios.

### FASE 2: MVP da Vertical de Ingressos (Tempo estimado: 4 semanas)
Foco total na produção do primeiro gerador de receita: a plataforma modular de gerenciamento e venda de ingressos.
- **Marco 1 (Gestão de Inventário):** Telas e APIs de cadastro de eventos, configuração de setores, capacidades e múltiplos lotes de ingressos com viradas automáticas de datas.
- **Marco 2 (Motor de Compra):** Criação de carrinho de compras de alta performance com retenção de ticket temporário, tela de checkout transparente integrada com gateways de pagamento focados em PIX.
- **Marco 3 (Emissão & Ingressos):** Motor gerador de QR Codes de bilhetes, integração para envio automatizado de PDFs transacionais por e-mail e criação de área do cliente segura.
- **Marco 4 (Controle de Acesso):** Criação da API de validação em milissegundos para uso de portarias físicas, e painel dashboard de presença e acessos em tempo real.

### FASE 3: Motor de SaaS Comercial e Novas Verticais (Tempo estimado: 5 semanas em diante)
Transformar a plataforma de ingressos em uma SaaS escalável e iniciar o desenvolvimento das verticais irmãs planejadas.
- **Marco 1 (SaaS Engine):** Implementação de planos de assinatura de Tenants, limites de faturamento do CORE e controle de bloqueio financeiro integrado à Stripe ou Asaas.
- **Marco 2 (Integração CRM):** Lançamento do módulo de CRM básico para captar o histórico dos compradores de ingressos das verticais, permitindo aos produtores o envio de malas diretas e campanhas de marketing integradas de novos eventos.
- **Marco 3 (Módulo de Agendamentos):** Reaproveitar a mecânica de lotes, datas e checkout de ingressos para estruturar a vertical de **Agendamento de Consultas/Serviços**, validando o poder de extrema reutilização do CORE.
