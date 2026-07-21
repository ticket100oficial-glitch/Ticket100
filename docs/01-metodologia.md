# 01 - Metodologia de Desenvolvimento

Este documento descreve as diretrizes de processo e fluxo de trabalho para o desenvolvimento dentro da **AI SaaS Factory**. A metodologia foca na simbiose entre o **Engenheiro/Arquiteto de Software** e a **Inteligência Artificial**, visando velocidade sem perda de qualidade e rigor arquitetural.

## 1. O Ciclo de Desenvolvimento "Doc-First"
Na AI SaaS Factory, o código é um efeito colateral de uma excelente especificação. É proibido desenvolver código sem antes validar e aprovar a documentação e os diagramas.

O ciclo de vida padrão de qualquer funcionalidade ou módulo é:

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│  1. Proposta &  │ ───> │  2. Modelagem & │ ───> │   3. Prompts    │
│  Especificação  │      │   Arquitetura   │      │ Estruturados IA │
└─────────────────┘      └─────────────────┘      └─────────────────┘
                                                           │
┌─────────────────┐      ┌─────────────────┐               │
│  6. Refatoração │      │ 5. Testes Unit/ │ <─────────────┘
│    & Entrega    │ <─── │   Integração    │
└─────────────────┘      └─────────────────┘
```

1. **Proposta e Especificação:** Escrita da funcionalidade em linguagem natural (Markdown), detalhando objetivos, restrições e critérios de aceitação.
2. **Modelagem e Arquitetura:** Definição das tabelas de banco de dados, interfaces TypeScript, rotas de API e impactos no CORE reutilizável.
3. **Prompts Estruturados para a IA:** Criação de instruções exatas para a IA gerar o código baseando-se estritamente na Clean Architecture (evitando alucinações e "slop" de IA).
4. **Geração e Validação:** Escrita do código executada pela IA sob supervisão do Arquiteto Principal.
5. **Testes automatizados:** Implementação imediata de testes unitários para a lógica de negócio e testes de integração para as APIs.
6. **Revisão e Refatoração:** Ajustes de performance, segurança e eliminação de duplicações.

## 2. Princípios de Codificação Baseada em IA
Para garantir que o código gerado por IA seja limpo, seguro e performático, o Arquiteto e a IA devem seguir estas regras de ouro:

- **Estrito respeito ao Escopo (Scope Discipline):** Não adicionar funcionalidades extras que não foram explicitamente requisitadas na especificação. Interfaces devem ser concisas e diretas.
- **Sem Códigos de Demonstração (No Mocking):** Todas as integrações com banco de dados, APIs de terceiros e serviços devem ser reais e baseadas em variáveis de ambiente. Não toleramos mocks de infraestrutura em ambiente de homologação/produção.
- **Sem Larping Técnico / Sem AI Slop:** Evitar logs excessivos ou prints decorativos no terminal como "CORE_SYSTEM_ONLINE", status bars coloridas artificiais ou margens de UI cheias de metadados inúteis. O sistema deve ser limpo e elegante.

## 3. Gestão de Mudanças e Decisões
Sempre que uma nova decisão técnica for tomada (ex: escolha de uma biblioteca, mudança na estratégia de cache ou alteração no schema do banco):
1. O arquivo `docs/06-tecnologias.md` ou `docs/08-modelagem-banco.md` **deve** ser atualizado imediatamente.
2. Os impactos no CORE devem ser descritos em `docs/04-core.md`.
3. Somente após a atualização documental é permitido prosseguir com o refactoring do código correspondente.
