# 07 - Padrões de API

Este documento estabelece o design das interfaces de comunicação da **AI SaaS Factory**. Seguir estes padrões garante que qualquer frontend ou aplicativo móvel integrado se comunique de forma homogênea com nossas APIs.

## 1. Princípios Básicos da API RESTful
- **Protocolo:** Todas as comunicações de API devem ser trafegadas obrigatoriamente através do protocolo HTTPS.
- **Formato dos Dados:** As APIs devem aceitar e responder exclusivamente dados estruturados no formato JSON.
- **Nomenclatura de URL:** Recursos de rotas devem utilizar substantivos no plural com convenção kebab-case (ex: `GET /api/v1/eventos`, `POST /api/v1/eventos-lotes`).

## 2. Versionamento
Todas as rotas de API públicas ou internas consumidas por clientes móveis e web devem incluir o prefixo de versão explicitamente para evitar quebras por atualizações retroativas:

`https://api.seusite.com/api/v1/recurso`

## 3. Estrutura Padrão de Respostas
Todas as rotas de API de sucesso e falha devem manter uma assinatura previsível.

### 3.1. Resposta de Sucesso (Para Coleções / Paginação)
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-v4-001",
      "nome": "Ingresso VIP - Show Especial",
      "preco": 15000,
      "quantidade": 100
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "totalCount": 45,
    "totalPages": 5
  }
}
```

### 3.2. Resposta de Sucesso (Para Recurso Único)
```json
{
  "success": true,
  "data": {
    "id": "uuid-v4-001",
    "nome": "Ingresso VIP - Show Especial",
    "preco": 15000,
    "quantidade": 100
  }
}
```

### 3.3. Resposta de Erro Unificada
Nenhum erro de banco de dados ou erro inesperado deve ser cuspido diretamente para o cliente sem tratamento adequado.
```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST_ERROR",
    "message": "A quantidade de ingressos solicitada excede a capacidade do lote.",
    "details": [
      {
        "field": "quantidade",
        "issue": "Deve ser menor ou igual a 5"
      }
    ],
    "timestamp": "2026-07-18T15:55:00Z"
  }
}
```

## 4. Códigos de Status HTTP Padrão
Utilize os códigos HTTP corretos de acordo com a semântica da requisição:

- **200 OK:** Requisição realizada com sucesso para consultas e atualizações.
- **201 Created:** Criação de novos recursos com sucesso.
- **204 No Content:** Atualização ou exclusão realizada com sucesso, sem corpo de retorno necessário.
- **400 Bad Request:** Dados de entrada inválidos (erros de validação DTO).
- **401 Unauthorized:** Token JWT de autenticação inválido ou ausente.
- **403 Forbidden:** Usuário autenticado, mas sem permissões de acesso ao recurso solicitado.
- **404 Not Found:** Recurso inexistente.
- **409 Conflict:** Violação de regras de integridade ou concorrência (ex: lote esgotado).
- **429 Too Many Requests:** Limite de requisições excedido (*Rate Limit*).
- **500 Internal Server Error:** Falhas não tratadas na aplicação ou indisponibilidade de banco de dados.

## 5. Filtros, Paginação e Busca
Consultas a listas devem sempre adotar paginação obrigatória para evitar lentidão no banco:
- Parâmetro `page`: Número da página ativa (Default: 1)
- Parâmetro `limit`: Quantidade de itens por página (Default: 10, Max: 100)
- Exemplo: `/api/v1/eventos?page=2&limit=25&busca=rock`
