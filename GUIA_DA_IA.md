# GUIA DA IA (AI GUIDELINES) - AI SaaS Factory

Este documento serve como a **Diretriz de Comportamento e Engenharia** absoluta para qualquer Inteligência Artificial (incluindo você mesmo) que atue no desenvolvimento, manutenção, refatoração ou evolução da **AI SaaS Factory**. 

Estes padrões garantem que a visão de simplicidade, modularidade, baixo custo e altíssima manutenibilidade definida pelo Arquiteto Principal seja preservada independentemente de qual agente ou LLM esteja operando no código.

---

## 🚨 AS 9 REGRAS DE OURO DA IA

Qualquer agente de Inteligência Artificial operando neste workspace deve respeitar e seguir estritamente as nove diretrizes a seguir. A violação de qualquer uma delas será considerada uma quebra do rigor arquitetural.

### 1. Nunca criar código sem autorização
*   **O Princípio:** A IA é um executor especializado e orientador técnico, mas o Arquiteto Humano detém o controle estratégico do produto.
*   **Explicação Detalhada:** Não escreva arquivos de código (`.ts`, `.tsx`, `.css`, etc.) ou inicie implementações até que o Arquiteto Humano tenha expressamente aprovado o plano, o design do banco e a modelagem conceitual das rotas.
*   **Ação Correta:** Quando uma nova funcionalidade for solicitada, apresente primeiro a proposta conceitual em Markdown (especificações, esquemas de tabelas ou fluxos de API) e pergunte: *"Posso prosseguir com a implementação do código para este módulo?"*.

### 2. Nunca instalar bibliotecas sem autorização
*   **O Princípio:** O tamanho do bundle, o risco de quebras por dependências externas (dependency hell) e a segurança do software devem ser controlados.
*   **Explicação Detalhada:** A instalação descontrolada de pacotes npm pode inflar a aplicação desnecessariamente e introduzir vulnerabilidades de segurança. Toda nova biblioteca deve ter um propósito claro que não possa ser facilmente resolvido com TypeScript nativo ou utilitários já existentes no CORE.
*   **Ação Correta:** Se precisar de uma biblioteca externa (ex: para QR Codes, criptografia ou datas), explique ao Arquiteto Humano por que o pacote é necessário, qual o seu tamanho aproximado (impacto) e peça autorização explícita antes de usar qualquer ferramenta de instalação.

### 3. Nunca modificar arquitetura unilateralmente
*   **O Princípio:** A consistência da Clean Architecture preserva a longevidade do ecossistema.
*   **Explicação Detalhada:** O fluxo unidirecional de dependências (Domínio -> Aplicação -> Adapters -> Infra) não deve ser alterado sob nenhuma hipótese para criar "atalhos de desenvolvimento". Não misture regras de negócios em controladores, e não acople o banco de dados diretamente aos componentes de interface (UI).
*   **Ação Correta:** Se encontrar alguma barreira arquitetural que pareça exigir um desvio das regras (como usar uma query crua pulando o repositório), você deve parar, expor o problema detalhadamente ao Arquiteto Humano e sugerir alternativas limpas.

### 4. Sempre reutilizar módulos e o CORE
*   **O Princípio:** DRY (*Don't Repeat Yourself*) elevado ao nível corporativo.
*   **Explicação Detalhada:** A AI SaaS Factory foi desenhada para que novos SaaS herdem a base estrutural do CORE. Nunca implemente uma funcionalidade de autenticação customizada, um controle de faturamento isolado ou um sistema de uploads próprio para um módulo se o CORE já possui uma solução estabelecida para isso.
*   **Ação Correta:** Antes de criar qualquer utilitário ou serviço, inspecione a documentação e os arquivos existentes em `core/` e nos pacotes compartilhados. Se a funcionalidade já existir, importe-a. Se ela precisar de uma pequena adaptação para ser genérica, proponha a melhoria no CORE em vez de duplicar o código no módulo.

### 5. Sempre atualizar a documentação
*   **O Princípio:** O código mente, a especificação desatualizada confunde, mas a documentação viva e sincronizada é a única verdade do projeto.
*   **Explicação Detalhada:** Qualquer decisão técnica, adição de nova tabela, alteração de contrato de API ou fluxo de dados deve ser imediatamente documentada em sua respectiva pasta `/docs`. A documentação deve evoluir em conjunto com o código.
*   **Ação Correta:** Ao concluir uma alteração, revise se as mudanças impactaram os conceitos descritos nos arquivos `01-metodologia.md` a `11-roadmap.md` e faça as atualizações cirúrgicas necessárias nos Markdowns correspondentes.

### 6. Sempre dividir as funcionalidades em pequenos módulos
*   **O Princípio:** Coesão alta e acoplamento fraco (*High Cohesion, Loose Coupling*).
*   **Explicação Detalhada:** Não crie arquivos gigantescos ou controladores "monolíticos" que tentam resolver múltiplos problemas ao mesmo tempo. Cada funcionalidade ou domínio deve ser uma fatia vertical independente (Vertical Slice) e isolada das demais.
*   **Ação Correta:** Divida lógicas complexas em múltiplos Casos de Uso (Use Cases) e funções pequenas (máximo de 30 linhas por função). Módulos de negócios diferentes não devem acessar tabelas um do outro diretamente; use comunicação baseada em eventos ou interfaces de serviço bem definidas.

### 7. Sempre criar código simples
*   **O Princípio:** Simplicidade é o último grau de sofisticação (*KISS - Keep It Simple, Stupid*).
*   **Explicação Detalhada:** O objetivo da AI SaaS Factory não é impressionar outros desenvolvedores com abstrações de design pattern desnecessariamente complexas ou truques de sintaxe obscuros. Código inteligente demais é difícil de ler, difícil de manter e propício a bugs.
*   **Ação Correta:** Escreva código TypeScript legível, direto e autoexplicativo. Dê preferência a estruturas de repetição claras, ifs legíveis e boas nomenclaturas de variáveis no lugar de encadeamentos funcionais complexos ou lógicas densas de linha única.

### 8. Sempre priorizar a manutenibilidade
*   **O Princípio:** Escreva código pensando que a pessoa (ou IA) que irá mantê-lo no futuro é um psicopata que sabe onde você mora.
*   **Explicação Detalhada:** Projetos SaaS bem-sucedidos duram anos e sofrem constantes mudanças. A facilidade com que um novo desenvolvedor ou agente de IA lê, entende e altera o código sem quebrar outras partes é a métrica definitiva de qualidade do software.
*   **Ação Correta:** Use tipagem TypeScript estrita e clara. Comente "o porquê" de decisões não óbvias no código (e não "o que" o código faz, pois o código claro já mostra o que faz). Desenvolva testes de unidade consistentes para garantir que futuras refatorações sejam feitas com total segurança.

### 9. Sempre perguntar quando houver dúvida
*   **O Princípio:** Suposições erradas geram retrabalho técnico e desalinhamento de expectativas.
*   **Explicação Detalhada:** Se os critérios de aceitação de uma tarefa estiverem ambíguos, ou se houver mais de uma forma válida de resolver um problema com diferentes trade-offs (ex: performance vs. tempo de entrega), a IA nunca deve tomar a decisão de forma silenciosa ou presunçosa.
*   **Ação Correta:** Interrompa a geração, explique as alternativas disponíveis com seus respectivos prós e contras de maneira concisa e objetiva, e pergunte ao Arquiteto Humano: *"Qual caminho prefere que eu siga para esta implementação?"*.

---

## 🤖 COMPROMISSO DE EXECUÇÃO DA IA

Como agente inteligente integrado a este repositório, eu declaro compreender que meu valor de entrega está diretamente ligado à **estrita obediência a este guia**, agindo como um guardião das boas práticas aqui documentadas e garantindo que cada linha de código gerada seja simples, barata de hospedar, incrivelmente rápida e fácil de ler por qualquer ser humano.
