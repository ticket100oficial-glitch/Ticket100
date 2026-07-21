# 03 - Padrões de Design e Qualidade de Código

Este documento estabelece as regras estritas de qualidade de código, padrões de nomenclatura e boas práticas que devem ser aplicadas em todos os repositórios e módulos da **AI SaaS Factory**.

## 1. Regras Gerais de Código (TypeScript Strict)
A configuração de TypeScript deve utilizar `strict: true`. É proibido desabilitar regras de checagem estática.

- **Sem `any`:** O uso do tipo `any` é estritamente proibido. Utilize tipos específicos, genéricos (`<T>`) ou `unknown` combinado com asserções de tipo (*Type Guards*) seguras.
- **Valores Nulos e Indefinidos:** Trate explicitamente valores opcionais usando `type | null` ou `type | undefined`. Evite o operador de asserção não-nula (`!`) a menos que seja estritamente validado na linha anterior.
- **Imutabilidade:** Prefira o uso de `readonly` para propriedades de classes, tipos e arrays (`ReadonlyArray<T>`) que não devam sofrer mutação após a criação.

## 2. Princípios SOLID e Clean Code
Todo desenvolvedor e IA deve programar com os seguintes guias mentais:

- **S - Single Responsibility Principle (Princípio de Responsabilidade Única):** Uma classe ou função deve ter um, e apenas um, motivo para mudar. Funções não devem ter mais do que 20-30 linhas.
- **O - Open/Closed Principle (Princípio Aberto/Fechado):** Entidades de software devem ser abertas para extensão, mas fechadas para modificação.
- **L - Liskov Substitution Principle (Princípio de Substituição de Liskov):** Subclasses ou implementações devem poder substituir suas classes base/interfaces sem quebrar o comportamento esperado.
- **I - Interface Segregação Principle (Princípio de Segregação de Interfaces):** Muitas interfaces de clientes específicas são melhores do que uma interface de propósito geral.
- **D - Dependency Inversion Principle (Princípio de Inversão de Dependência):** Dependa de abstrações, não de implementações concretas.

## 3. Padrão de Nomenclatura e Arquivos
Para garantir a coesão visual e estrutural do projeto, usamos a convenção kebab-case para arquivos e pastas, e camelCase/PascalCase no código:

### 3.1. Arquivos e Diretórios
- **Nomes de Arquivos:** `kebab-case` (ex: `criar-evento.use-case.ts`, `ingresso.repository.ts`, `checkout-form.tsx`).
- **Nomes de Pastas:** `kebab-case` (ex: `use-cases`, `components`, `event-card`).

### 3.2. Código (TS/TSX)
- **Interfaces:** Prefixadas com `I` (ex: `IUserRepository`, `IEventService`).
- **Classes:** PascalCase (ex: `PostgresEventRepository`, `CreateEventUseCase`).
- **Funções, Variáveis e Instâncias:** camelCase (ex: `getEventById`, `totalPrice`, `eventRepository`).
- **Componentes React:** PascalCase (ex: `EventCard`, `TicketSelector`).
- **Constantes e Enums:** UPPER_SNAKE_CASE (ex: `MAX_RETRIES`, `TicketStatus.PAID`).

## 4. Estrutura de Diretórios Recomendada por Módulo/Domínio
Cada domínio funcional do backend ou frontend deve seguir uma estrutura limpa:

```
/modulo-exemplo
  ├── domain/
  │    ├── entities/         # Entidades de negócio puras
  │    └── value-objects/    # Objetos de valor reutilizáveis
  ├── application/
  │    ├── use-cases/        # Casos de uso específicos
  │    └── ports/            # Interfaces de repositórios/serviços
  ├── adapters/
  │    ├── controllers/      # Controladores de rotas
  │    └── gateways/         # Implementações de serviços externos (ex: Pagamentos)
  └── infra/
       └── repositories/     # Persistência concreta (Postgres, Prisma, etc.)
```
