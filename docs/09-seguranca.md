# 09 - Segurança da Informação

Este documento estabelece as diretrizes rígidas de segurança da informação adotadas em toda a arquitetura e ciclos de desenvolvimento da **AI SaaS Factory** para proteger as regras de negócio dos inquilinos e os dados dos usuários finais contra ameaças externas e vazamentos.

## 1. Segurança no Isolamento de Dados (Anti-Cross Tenant Leaks)
A maior vulnerabilidade em sistemas SaaS é o vazamento de dados inter-inquilinos (quando o Cliente A visualiza os dados do Cliente B).
- **Proteção do Postgres RLS:** Conforme descrito no documento de Modelagem de Banco, confiamos na segurança em nível de linha (RLS) diretamente no banco de dados. Qualquer instrução SQL enviada pela nossa aplicação é interceptada e restringida pelo Postgres ao `tenant_id` ativo daquela sessão.
- **Revisão Sistemática de Consultas:** Queries personalizadas de leitura ou escrita cruas (*raw SQL*) que por algum motivo excepcional ignorem o RLS devem passar por auditoria técnica manual dupla e obrigatória.

## 2. Autenticação e Autorização Seguras (Identity Security)
- **Token JWT (JSON Web Tokens):** Emitido e assinado pelo Firebase Authentication. Nunca armazenamos segredos de autenticação ou chaves de criptografia no código-base.
- **Auditoria de Assinatura de Tokens:** Todas as requisições de rotas protegidas passam por um middleware que valida a integridade, expiração e autor do token contra os certificados de chave pública oficiais do Firebase.
- **Princípio do Menor Privilégio (Least Privilege Principle):** Nenhum usuário ou chave de serviço recebe privilégios adicionais por padrão. As permissões de acesso ao banco e APIs são granulares e divididas por Roles.

## 3. Segurança de Dados Sensíveis e APIs (Criptografia & Configs)
- **Criptografia em Trânsito:** HTTPS obrigatório em todas as conexões públicas. Configuração TLS v1.3 recomendada no balanceador ou gateway de borda.
- **Criptografia em Repouso:** Os discos persistentes do banco de dados PostgreSQL e buckets de armazenamento de assets estáticos (comprovantes de ingressos, etc.) devem utilizar criptografia de disco ativa.
- **Valores Monetários e Cartões:** **Nunca** armazene dados crus de cartões de crédito em nossas tabelas do PostgreSQL. Toda operação de checkout deve ser tokenizada na ponta cliente via SDK oficial do gateway de pagamentos (Stripe, Asaas, etc.), recebendo apenas tokens de transações seguros.
- **Variavéis de Ambiente:** Nenhuma chave de API privada (`STRIPE_SECRET_KEY`, `FIREBASE_ADMIN_PRIVATE_KEY`) pode ser declarada diretamente no código. O uso de arquivos `.env` é exclusivo para desenvolvimento local, e em ambiente produtivo, dependemos de cofres de segredos confiáveis (*GCP Secret Manager*).

## 4. Proteção contra Ataques Comuns (OWASP Top 10)
- **SQL Injection:** Evitado nativamente pelo uso de Drizzle ORM com consultas parametrizadas tipadas e mapeadas.
- **XSS (Cross-Site Scripting):** O Next.js limpa (*escapes*) nativamente expressões no React. Adicionalmente, implementamos políticas rígidas de *Content Security Policy* (CSP) nos headers de resposta.
- **CSRF (Cross-Site Request Forgery):** Protegido pelo uso de cabeçalhos de autenticação Bearer exclusivos de requisições de cliente e cookies protegidos com atributo `SameSite=Strict` e `Secure`.
- **DDoS na Venda de Ingressos:** Viradas de lotes de ingressos podem sofrer com robôs de compra em massa (*scalpers*). Implementamos limitadores de requisição (*Rate Limiting*) robustos integrados em nível de gateway de borda (Cloudflare) e camadas de barreira de validação (*recaptcha*) em fluxos de criação de checkout.
