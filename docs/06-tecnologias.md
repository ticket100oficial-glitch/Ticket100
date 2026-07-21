# 06 - Stack de Tecnologias

Este documento define a stack tecnológica padrão para a **AI SaaS Factory**, justificando a escolha de cada componente com base em critérios de velocidade de desenvolvimento, performance, facilidade de manutenção e custos operacionais de hospedagem.

## 1. Stack Tecnológica Unificada

| Camada | Tecnologia | Versão Sugerida | Justificativa |
|---|---|---|---|
| **Frontend Web** | **Next.js (React)** | 15+ (App Router) | SEO nativo, SSR de alta performance para venda de ingressos, renderização híbrida estática/dinâmica e excelente ecossistema. |
| **Componentes UI** | **Shadcn UI + Tailwind** | v4.0 / Última estável | Design moderno baseado em Radix Primitives, customização total de estilos sem criar excesso de CSS no bundle, e facilidade de manutenção sem acoplamento a bibliotecas monolíticas. |
| **Animações** | **Motion** | Última | Transições fluidas e micro-interações que melhoram drasticamente a percepção de qualidade do produto. |
| **Backend API** | **NestJS** | 10+ (ou Next.js API Routes) | Arquitetura opinativa corporativa, injeção de dependência elegante de fábrica, modularidade nativa perfeita para separar domínios e suporte de primeira classe para TypeScript. |
| **Banco de Dados** | **PostgreSQL** | 16+ | Confiabilidade ACID insuperável, suporte nativo a JSONB de alta performance, recursos de Row-Level Security (RLS) para isolamento perfeito de inquilinos e extensões geográficas (PostGIS) se necessário. |
| **Acesso a Dados** | **Drizzle ORM** | Última estável | TypeScript-first de verdade, extremamente rápido (sem overhead de runtime do Prisma), sintaxe SQL pura sem mágica e migrações seguras e declarativas. |
| **Containers** | **Docker** | Versão Estável | Padronização absoluta de ambientes de desenvolvimento, homologação e produção, eliminando o clássico problema "funciona na minha máquina". |
| **Autenticação** | **Firebase Auth** | Versão Estável | Gestão de credenciais extremamente segura desenvolvida pelo Google, diminuindo a responsabilidade legal por vazamento de senhas e acelerando o setup inicial. |

## 2. Decisões Arquiteturais da Stack

### 2.1. Por que NestJS no Backend em vez de usar apenas Next.js Server Actions para tudo?
Embora o Next.js App Router seja excelente para gerenciar rotas de UI e pequenas APIs, sistemas complexos com regras de negócio extensas, filas de tarefas de background (BullMQ/Redis) e integrações assíncronas complexas tornam-se difíceis de organizar apenas com rotas Next.js. O **NestJS** provê uma estrutura corporativa sólida baseada em módulos, controladores, serviços, pipes de validação e guardiões de segurança, ideal para o CORE reutilizável de uma fábrica de SaaS.

### 2.2. Por que Drizzle ORM sobre o Prisma?
O Prisma possui um motor em Rust que precisa ser carregado no runtime de funções serverless, gerando problemas de *Cold Start* indesejados. O **Drizzle ORM** é escrito inteiramente em TypeScript, atua como um mero gerador de consultas SQL sem overhead de runtime, e possui uma tipagem estrita inigualável, o que casa perfeitamente com nossa exigência de TypeScript Strict.

### 2.3. Por que Docker e Arquitetura Serverless?
Docker garante que possamos mover nossa aplicação para qualquer nuvem com zero atrito. O empacotamento em containers permite o deploy rápido em serviços como **Google Cloud Run**, que escalam até zero quando não há tráfego (reduzindo absurdamente os custos operacionais do MVP), e respondem instantaneamente a picos de tráfego, comuns durante a abertura de lotes de vendas de grandes eventos na plataforma de ingressos.
