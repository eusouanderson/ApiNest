<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).


# API Users Nest

## Como utilizar o CRUD de Usuários

O CRUD de usuários permite armazenar, consultar, atualizar e excluir usuários em memória.

### Estrutura do Usuário

```json
{
  "id": "uuid-gerado-automaticamente",
  "name": "Nome do Usuário",
  "email": "email@exemplo.com"
}
```

### Endpoints da API

#### 1. Criar Usuário (`POST /users`)
Cria um novo usuário na memória. Valida se o e-mail já está cadastrado.

- **URL:** `/users`
- **Método:** `POST`
- **Body:**
  ```json
  {
    "name": "Anderson",
    "email": "anderson@exemplo.com"
  }
  ```
- **Resposta (201 Created):**
  ```json
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Anderson",
    "email": "anderson@exemplo.com"
  }
  ```
- **cURL para Testar:**
  ```bash
  curl -X POST http://localhost:3000/users \
    -H "Content-Type: application/json" \
    -d '{"name": "Anderson", "email": "anderson@exemplo.com"}'
  ```

#### 2. Listar Todos os Usuários (`GET /users`)
Retorna a lista completa de usuários cadastrados em memória.

- **URL:** `/users`
- **Método:** `GET`
- **Resposta (200 OK):**
  ```json
  [
    {
      "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "name": "Anderson",
      "email": "anderson@exemplo.com"
    }
  ]
  ```
- **cURL para Testar:**
  ```bash
  curl -X GET http://localhost:3000/users
  ```

#### 3. Consultar Usuário por ID (`GET /users/:id`)
Retorna os dados de um único usuário específico.

- **URL:** `/users/:id`
- **Método:** `GET`
- **Resposta (200 OK):**
  ```json
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Anderson",
    "email": "anderson@exemplo.com"
  }
  ```
- **cURL para Testar:**
  ```bash
  curl -X GET http://localhost:3000/users/<USER_ID>
  ```

#### 4. Atualizar Usuário (`PATCH /users/:id`)
Atualiza parcialmente o nome e/ou e-mail de um usuário existente.

- **URL:** `/users/:id`
- **Método:** `PATCH`
- **Body (Campos Opcionais):**
  ```json
  {
    "name": "Anderson Silva",
    "email": "anderson.silva@exemplo.com"
  }
  ```
- **Resposta (200 OK):**
  ```json
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Anderson Silva",
    "email": "anderson.silva@exemplo.com"
  }
  ```
- **cURL para Testar:**
  ```bash
  curl -X PATCH http://localhost:3000/users/<USER_ID> \
    -H "Content-Type: application/json" \
    -d '{"name": "Anderson Silva", "email": "anderson.silva@exemplo.com"}'
  ```

#### 5. Excluir Usuário (`DELETE /users/:id`)
Remove o usuário da memória.

- **URL:** `/users/:id`
- **Método:** `DELETE`
- **Resposta (204 No Content):** Sem conteúdo.
- **cURL para Testar:**
  ```bash
  curl -X DELETE http://localhost:3000/users/<USER_ID>
  ```

---

### Testando com o REST Client (VS Code / IntelliJ)

O projeto conta com um arquivo pronto em [`rest/user.http`](file:///home/eusouanderson/treino/ApiNest/rest/user.http) para testar todos os endpoints sem precisar do cURL.

#### Passo a passo:
1. Inicie a aplicação com `pnpm run start:dev`.
2. No VS Code, instale a extensão **REST Client** (criada por *Huachao Mao*).
3. Abra o arquivo [`rest/user.http`](file:///home/eusouanderson/treino/ApiNest/rest/user.http).
4. Clique no link **`Send Request`** que aparecerá logo acima da requisição desejada.
5. Execute a primeira requisição `POST /users` para criar o usuário.
6. Copie o `id` recebido no retorno JSON e substitua `COLE_O_ID_AQUI` nas demais requisições (`GET /users/:id`, `PATCH /users/:id`, `DELETE /users/:id`).
