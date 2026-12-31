# Encurta

Aplicação web para encurtar URLs e acompanhar o número de acessos. O projeto foi criado como exercício prático com Laravel for Go e tecnologias modernas de frontend.

## Funcionalidades

- Criação de links curtos a partir de URLs válidas.
- Redirecionamento para o endereço original.
- Contagem de acessos por link.
- Exibição dos links cadastrados e de suas estatísticas.
- Suporte a links expirados no modelo; a criação e configuração de expiração ainda não estão disponíveis pela interface.

> **Observação:** o projeto não possui autenticação. Os links cadastrados são exibidos para qualquer pessoa que acesse a aplicação.

## Tecnologias

- Go 1.27
- Laravel for Go 0.7
- SQLite
- Inertia.js, React e TypeScript
- Tailwind CSS

## Requisitos

- Go 1.27 ou superior
- Node.js 22.18+, 24.11+ ou 26+
- npm
- Git

## Instalação e execução

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/UxieGu1/shortener-laravel-go.git
cd shortener-laravel-go
cp .env.example .env
go mod download
npm install
```

Gere a chave da aplicação, execute as migrações e inicie o ambiente de desenvolvimento:

```bash
go run . key:generate
go run . migrate
npm run dev
```

O comando de desenvolvimento inicia a aplicação Go, o worker da fila e o servidor de frontend. Consulte o terminal para ver os endereços locais disponibilizados.

## Rotas

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/` | Exibe os links cadastrados |
| `POST` | `/links` | Cria um link pela interface web |
| `GET` | `/{code}` | Redireciona para a URL original e registra o acesso |
| `POST` | `/api/links` | Cria um link pela API |
| `GET` | `/api/version` | Retorna a versão do Laravel for Go |

Para criar um link pela API, envie a URL em JSON:

```bash
curl -X POST http://localhost:8000/api/links \
  -H "Content-Type: application/json" \
  -d '{"url":"https://go.dev"}'
```

## Testes

Execute os testes do projeto com:

```bash
go test ./...
```

## Licença

Este projeto está disponível sob a licença [MIT](LICENSE.md).
