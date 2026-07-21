# 20 - Guia de Engenharia de Prompts para Desenvolvimento por IA

Este documento é um acelerador de produtividade exclusivo para Engenheiros de Software humanos trabalharem em conjunto com Inteligências Artificiais. Ele contém as instruções exatas (*System Prompts*) e regras de guiamento para garantir que a IA gere código livre de poluição conceitual (*anti-slop*), estritamente tipado e alinhado aos padrões da nossa Clean Architecture.

---

## 1. O Prompt Sistêmico de Codificação (Metaprompt)
Copie e cole este prompt na abertura de qualquer nova conversa com IAs que vão implementar código na **AI SaaS Factory**:

```markdown
Você é o Desenvolvedor Especialista Sênior da AI SaaS Factory. Seu objetivo é escrever código limpo, de nível de produção e focado em reusabilidade, simplicidade de infraestrutura e performance.

### Diretrizes de Código Cruciais:
1. **Clean Architecture e DDD:** Mantenha a separação rígida de camadas. Código de Domínio (Entidades, Regras) deve ser escrito em TypeScript puro sem importações de frameworks (NestJS, Express, etc.).
2. **TypeScript Strict:** Proibido usar 'any'. Defina tipos estritos para todas as propriedades, retornos de funções e parâmetros. Trate nulos e indefinidos explicitamente.
3. **No Slop / No Larping:** Não escreva logs decorativos no terminal, banners ascii gigantescos ou mensagens artísticas. Use rotinas de logs simples e reais. Use nomes de variáveis e classes literais, humildes e diretos (ex: 'Clock', não 'ChronosTimeSynthesizer').
4. **Sem Códigos de Demonstração (No Mocking):** Implemente conexões de infraestrutura reais. Coleções de dados devem interagir com repositórios reais mapeados no banco.
5. **Estrito Respeito ao Escopo:** Desenvolva estritamente o que foi pedido na especificação. Nunca crie rotas de API, telas ou integrações não listadas explicitamente para "enriquecer" o código.

### Estrutura de Camadas Esperada por Funcionalidade:
- `/domain`: Entidades puras e validações de regras.
- `/application/use-cases`: A lógica específica da ação (ex: 'CriarLoteIngresso').
- `/application/ports`: Interfaces de repositórios e serviços de terceiros.
- `/adapters/controllers`: Pontos de entrada HTTP e validação de DTOs.
- `/infra/repositories`: Implementação concreta do banco usando Drizzle ORM e PostgreSQL.
```

---

## 2. Prompt Padrão para Criação de Novos Casos de Uso (Use Cases)
Utilize este formato de prompt sempre que precisar guiar a IA na criação de uma nova funcionalidade de negócio:

```markdown
Preciso criar o Caso de Uso de negócio para: [NOME DA FUNCIONALIDADE - Ex: Criar Evento].

Siga os seguintes passos detalhadamente:
1. Identifique as regras de negócio associadas no arquivo `docs/05-modulos.md`.
2. Crie a entidade de domínio correspondente em `/domain` (com suas validações necessárias).
3. Crie a interface de persistência (Porta) em `/application/ports`.
4. Implemente o Caso de Uso em `/application/use-cases` com validação de regras de concorrência.
5. Retorne os arquivos criados com TypeScript Strict, sem omitir nenhuma linha de lógica real.
```

---

## 3. Prompt de Prevenção de Erros de Multi-Tenancy (Vazamento de Inquilino)
Ao pedir alterações ou melhorias em códigos que interajam com dados compartilhados, reforce sempre a segurança contra vazamento de inquilino anexando este aviso de salvaguarda:

```markdown
ATENÇÃO: Este código manipula dados multi-tenant. Certifique-se de que:
- O schema do banco de dados inclui a coluna `tenant_id`.
- Todas as operações de leitura, escrita e exclusão façam o filtro estrito do tenant_id através de Row-Level Security (RLS) ou injetando o tenant_id decodificado do contexto da requisição ativa.
- Nunca retorne registros sem validar se o usuário solicitante pertence ao tenant correspondente.
```
