# 02 - Arquitetura de Software

Este documento define os pilares arquiteturais da **AI SaaS Factory**, baseados nos princípios da **Clean Architecture** (Arquitetura Limpa), separação de conceitos (*Separation of Concerns*) e design orientado a domínios (*Domain-Driven Design - DDD*).

## 1. Princípios Fundamentais
A nossa arquitetura visa proteger a regra de negócio central contra mudanças tecnológicas, frameworks, bancos de dados ou APIs externas.

- **Independência de Framework:** A lógica de negócios não deve depender da existência de uma biblioteca ou framework específico (NestJS, Next.js, Express, etc.).
- **Testabilidade:** As regras de negócios podem ser testadas sem o banco de dados, servidor web ou qualquer outro elemento externo.
- **Independência da UI:** A interface do usuário (UI) pode mudar facilmente (ex: de Next.js Web para React Native Mobile) sem alterar as regras de negócios subjacentes.
- **Independência de Banco de Dados:** A lógica de negócios não sabe se estamos usando PostgreSQL, MongoDB ou Firebase Firestore. Ela se comunica por meio de abstrações (Interfaces/Portas de Repositório).

## 2. Camadas da Aplicação
Dividimos o sistema em quatro camadas circulares concêntricas, onde a dependência aponta sempre de fora para dentro:

```
┌────────────────────────────────────────────────────────┐
│                        Camada Externa (Infra)          │
│     (Express/NestJS, PostgreSQL, Docker, Firebase)     │
│  ┌──────────────────────────────────────────────────┐  │
│  │                     Camada de Interface (Adapters)│  │
│  │           (Controllers, Presenters, Gateways)    │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │                  Camada de Aplicação       │  │  │
│  │  │            (Casos de Uso / Use Cases)      │  │  │
│  │  │  ┌──────────────────────────────────────┐  │  │  │
│  │  │  │             Camada de Domínio        │  │  │  │
│  │  │  │           (Entidades e Regras)       │  │  │  │
│  │  │  └──────────────────────────────────────┘  │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

### 2.1. Domínio (Entities & Value Objects)
- É o núcleo mais interno. Contém as regras de negócio empresariais mais puras.
- Representa os objetos de negócio reais (ex: `Evento`, `Ingresso`, `Tenant`, `Usuario`).
- Não possui dependências externas. É escrito em TypeScript puro sem imports de frameworks.

### 2.2. Aplicação (Use Cases)
- Contém as regras de negócios específicas da aplicação (ex: `ComprarIngresso`, `CriarEvento`, `AutenticarUsuario`).
- Orquestra o fluxo de dados de e para as entidades.
- Define **interfaces** para dependências externas que serão injetadas (ex: `IIngressoRepository`, `IPaymentGateway`).

### 2.3. Interface Adapters (Controllers, Repositories, Presenters)
- Converte os dados no formato mais conveniente para os casos de uso e entidades.
- Contém os controladores da API (ex: controladores NestJS) e a implementação de repositórios concretos (ex: `DrizzlePostgresRepository`).
- Transforma respostas complexas de banco em Data Transfer Objects (DTOs) prontos para o consumo do Frontend.

### 2.4. Frameworks & Drivers (External Infrastructure)
- A camada mais externa onde tudo pode mudar com frequência.
- Inclui o banco de dados PostgreSQL, ferramentas ORM, serviços de nuvem, servidores web, sistemas de filas e bibliotecas de terceiros.

## 3. Fluxo de Controle de Injeção de Dependência
Para manter o acoplamento baixo, usamos a **Inversão de Dependência (Dependency Inversion Principle - DIP)**:
1. O Caso de Uso em `Aplicação` precisa salvar um dado. Ele usa a interface `IUserRepository`.
2. A camada de `Infraestrutura` implementa a classe `PostgresUserRepository` herdando de `IUserRepository`.
3. O container de injeção de dependência do **NestJS** instancia `PostgresUserRepository` e injeta-o no construtor do Caso de Uso em tempo de execução.

Desta forma, se decidirmos migrar o banco de dados ou a estratégia de persistência para o Firestore (Firebase), apenas criamos um `FirestoreUserRepository` que herda de `IUserRepository` e alteramos a injeção na camada de Infra, sem tocar em uma única linha de lógica de negócios do Caso de Uso.
