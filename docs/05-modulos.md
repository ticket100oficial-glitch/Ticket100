# 05 - Módulos de Domínio e Vertical de Ingressos

Este documento detalha o padrão de integração de módulos de negócios na **AI SaaS Factory**, com foco profundo no primeiro produto desenvolvido: a **Plataforma de Venda de Ingressos (Ticketing SaaS)**.

## 1. Padrão de Integração de Módulos
Módulos são fatias de funcionalidades de negócios (*vertical slices*) auto-contidas. Eles dependem do **CORE** para autenticação, isolamento de inquilino e faturamento, mas sua regra de negócios interna é totalmente isolada.

- **Baixo Acoplamento:** Um módulo nunca deve acessar diretamente as tabelas de outro módulo. A comunicação entre módulos ocorre via **Eventos de Domínio** assíncronos (pub/sub) ou através de **APIs/Services** bem definidos.
- **Arquitetura Modular em NestJS:** Cada módulo possui seu próprio diretório, entidades, controladores de rotas, repositórios e esquemas de banco de dados, facilitando sua extração para microsserviços individuais se o volume de tráfego exigir.

## 2. Primeiro Produto: Plataforma de Venda de Ingressos
Esta vertical permite que qualquer Tenant configure sua própria loja e gerencie vendas de ingressos para eventos físicos ou online.

```
                      ┌────────────────────────┐
                      │    MÓDULO INGRESSOS    │
                      └───────────┬────────────┘
         ┌────────────────────────┼────────────────────────┐
         ▼                        ▼                        ▼
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│ Gestão Eventos   │    │ Motor de Vendas  │    │ Validação Acesso │
│ - Categorias     │    │ - Carrinho       │    │ - Geração QR     │
│ - Lotes          │    │ - Cupons         │    │ - App de Check-in│
│ - Capacidade     │    │ - Checkout       │    │ - Dash de Acesso │
└──────────────────┘    └──────────────────┘    └──────────────────┘
```

### 2.1. Funcionalidades do Módulo de Ingressos
1. **Gestão de Eventos e Lotes:**
   - Criação de eventos com descrição, imagens, mapas de assentos ou setores, datas e status (Ativo, Rascunho, Encerrado).
   - Gerenciamento de múltiplos lotes de ingressos com controle automático de virada de lote por data ou por quantidade vendida.
   - Controle rígido de capacidade máxima para evitar *overbooking*.

2. **Motor de Checkout e Vendas de Alta Performance:**
   - Carrinho de compras otimizado (tempo limite de reserva do ingresso temporário para evitar esgotamento de lotes por carrinhos abandonados).
   - Processamento de cupons de desconto (porcentagem ou valor fixo) com limites globais e por usuário.
   - Integração com gateways de pagamentos rápidos (foco principal em **Pix** para confirmação instantânea de compras no Brasil, e cartão de crédito com análise de antifraude integrada).

3. **Geração de Ingressos e QR Code:**
   - Emissão de ingressos em PDF enviados por e-mail e disponíveis na área do cliente.
   - Geração de QR Code criptografado exclusivo para cada ingresso, impedindo clonagem ou falsificação.

4. **Validação e Check-in de Eventos:**
   - API de validação rápida em milissegundos para ser consumida por aplicativos coletores de portaria.
   - Dashboard de presença em tempo real mostrando percentual de entrada por setor e horários de pico.

## 3. Próximas Verticais do Roadmap Técnico
A modelagem do CORE garante que os dados dos compradores de ingressos e faturamento possam ser alimentados no futuro módulo de **CRM** (para campanhas de remarketing de eventos passados) e no módulo de **ERP** (para conciliação financeira automática das vendas dos lotes), reafirmando o poder da arquitetura modular reutilizável.
