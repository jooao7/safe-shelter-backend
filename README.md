# 🏠 Safe Shelter - Backend

Backend do projeto **Safe Shelter**, uma solução desenvolvida para organizar informações sobre abrigos em situações de enchentes, facilitando o acesso a dados como capacidade, ocupação atual e status dos locais disponíveis.

## 📌 Problema escolhido

O projeto foca no problema de **falta de informação sobre abrigos disponíveis** durante enchentes. Em situações de emergência, muitas pessoas precisam sair de suas casas rapidamente e não sabem para onde ir, ou encontram informações desatualizadas e espalhadas em diferentes canais.

## 💡 Solução proposta

A API do Safe Shelter centraliza o cadastro e a listagem de abrigos, permitindo que o frontend consulte informações atualizadas sobre os locais disponíveis.

## 🚀 Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL
- CORS
- dotenv
- Nodemon

## 📁 Estrutura do projeto

```bash
src/
├── config/
│   └── db.js
├── controllers/
│   └── shelter.controller.js
├── database/
│   └── schema.sql
├── routes/
│   └── shelter.routes.js
└── server.js
```

## 🗄️ Banco de dados

Crie o banco:
```bash
CREATE DATABASE safe_shelter;
```
Crie a tabela:
```bash
CREATE TABLE shelters (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  address TEXT,
  city VARCHAR(100),
  capacity INT,
  current_occupancy INT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
## ⚙️ Configuração

Crie um arquivo .env na raiz do backend:

```bash
DB_USER=postgres
DB_HOST=localhost
DB_NAME=safe_shelter
DB_PASSWORD=sua_senha
DB_PORT=5432
PORT=3000
```
Exemplo de conexão usada pelo projeto:
```bash
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
```
## ▶️ Como rodar

Instale as dependências:
```bash
npm install
```
Inicie o servidor:
```bash
npm run dev
```
Servidor disponível em:
```bash
http://localhost:3000
```
## 🔗 Rotas da API
### 📥 Listar abrigos
```bash
GET /shelters
```
Resposta esperada:
```bash
[
  {
    "id": 1,
    "name": "Abrigo Central",
    "address": "Rua A, 123",
    "city": "Rio de Janeiro",
    "capacity": 100,
    "current_occupancy": 40,
    "status": "disponivel",
    "created_at": "2026-04-27T00:00:00.000Z"
  }
]
```
### 📤 Criar abrigo
```bash
POST /shelters
```
Body:
```bash
{
  "name": "Abrigo Central",
  "address": "Rua A, 123",
  "city": "Rio de Janeiro",
  "capacity": 100,
  "current_occupancy": 40,
  "status": "disponivel"
}
```

## 🧪 Documentação da API

A API deve ser documentada no Postman com as seguintes requisições:

GET /shelters
POST /shelters
## ✅ Status do projeto

Backend funcional com:

* Conexão com PostgreSQL
* Rota de listagem de abrigos
* Rota de cadastro de abrigos
* Integração preparada para consumo pelo front-end Angular