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