# 10 - Deploy e Infraestrutura de Hospedagem

Este documento descreve as diretrizes para conteinerização, automação de CI/CD e infraestrutura de nuvem Serverless recomendadas para hospedar a plataforma **AI SaaS Factory** com custos extremamente reduzidos e alta elasticidade.

## 1. Conteinerização com Docker
Adotamos containers para empacotar toda a aplicação de forma portável, estável e reprodutível. Abaixo, definimos o padrão de criação dos ambientes para o Frontend (Next.js) e para o Backend (NestJS).

### 1.1. Arquitetura Multi-Stage Build
Nossos arquivos de especificação de container Docker (`Dockerfile`) utilizam compilação em múltiplos estágios (*Multi-Stage Build*). Isto garante que ferramentas de build pesadas e código-fonte cru não sejam enviados para a imagem final de produção, mantendo-a com um tamanho absurdamente pequeno e imune a vulnerabilidades de pacotes de desenvolvimento.

1. **Estágio 1 - Dependências:** Instalação limpa das dependências de produção e desenvolvimento.
2. **Estágio 2 - Compilação (Build):** Compila e otimiza o código TypeScript para Javascript nativo leve.
3. **Estágio 3 - Produção (Runner):** Copia exclusivamente os arquivos estáticos e os Javascripts compilados gerados no Estágio 2, gerando uma imagem de container extremamente leve (< 150MB).

## 2. Hospedagem Serverless Elasticidade Máxima (Custos Baixos)
Fábricas de SaaS necessitam de custos iniciais baixos para validar MVP, mas capacidade de escala massiva para quando o produto engajar. O **Google Cloud Run** é o nosso destino de infraestrutura padrão:

```
                          ┌────────────────────────┐
                          │     Requisição Web     │
                          └───────────┬────────────┘
                                      │ (HTTPS)
                                      ▼
                        ┌────────────────────────────┐
                        │   Balanceador de Carga /   │
                        │    Gateway Cloudflare      │
                        └─────────────┬──────────────┘
                                      │
                                      ▼
                        ┌────────────────────────────┐
                        │   Google Cloud Run (SaaS)  │
                        │  Escala de 0 a N instâncias│
                        └─────────────┬──────────────┘
                                      │
                       ┌──────────────┴──────────────┐
                       ▼                             ▼
         ┌──────────────────────────┐   ┌──────────────────────────┐
         │ PostgreSQL Serverless    │   │ Firebase Auth Service    │
         │ (Cloud SQL c/ Free Tier) │   │ (Identity Platform)      │
         └──────────────────────────┘   └──────────────────────────┘
```

- **Escala até Zero:** Quando ninguém estiver acessando o SaaS (durante a madrugada, por exemplo), o Cloud Run desliga totalmente os containers ativos. O custo de manter a aplicação ligada neste período é de **$0.00**, eliminando custos de servidores dedicados ociosos.
- **Escala Instantânea por Demanda:** Em eventos de grande porte (venda massiva de lotes de ingressos), o sistema responde ao aumento súbito de latência iniciando centenas de cópias paralelas do container em milissegundos para absorver o tráfego sem que a aplicação caia.

## 3. Pipeline de CI/CD Automatizado
O fluxo de atualização do sistema é totalmente automatizado utilizando GitHub Actions:

```
[Push no branch Main]
        │
        ▼
[Execução de Lint & TypeScript check]
        │
        ▼
[Execução de Testes Unitários e de Integração]
        │
        ▼
[Compilação da Imagem Docker Multi-Stage]
        │
        ▼
[Envio da imagem para o Registro de Imagens (Artifact Registry)]
        │
        ▼
[Gatilho de deploy sem interrupção de serviço (Green-Blue) no Cloud Run]
```

Desta forma, garantimos estabilidade nas entregas de novos módulos, impedindo que alterações que quebrem as validações do compilador ou dos testes unitários cheguem a ambientes de produção.
