# ⚔️ Overwatch CRUD — Backend

API REST para gerenciamento de heróis do Overwatch, desenvolvida com **Node.js**, **Express** e **MongoDB**.

---

## 🛠️ Tecnologias

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/)
- [dotenv](https://github.com/motdotla/dotenv)
- [CORS](https://github.com/expressjs/cors)

---

## 📁 Estrutura de Pastas

```
backend/
├── src/
│   ├── config/
│   │   └── database.js       # Conexão com o MongoDB
│   ├── controllers/
│   │   └── heroiController.js  # Lógica das operações CRUD
│   ├── models/
│   │   └── Heroi.js          # Schema do herói
│   ├── routes/
│   │   └── heroiRoutes.js    # Definição das rotas
│   └── server.js             # Entrada da aplicação
├── .env                      # Variáveis de ambiente
└── package.json
```

---

## ⚙️ Configuração

### 1. Instalar dependências

```bash
cd backend
npm install
```

### 2. Configurar o `.env`

```env
PORT=3000
MONGO_URI=sua_string_de_conexao_mongodb
```

> Se usar MongoDB Atlas, a URI tem o formato:
> `mongodb+srv://usuario:senha@cluster.mongodb.net/overwatch-db`

### 3. Rodar o servidor

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Produção
npm start
```

O servidor sobe em `http://localhost:3000`.

---

## 🔀 Rotas da API

Base URL: `/api`

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/herois` | Lista todos os heróis |
| GET | `/herois/:id` | Busca herói por ID |
| POST | `/herois` | Cria um novo herói |
| PUT | `/herois/:id` | Atualiza um herói |
| DELETE | `/herois/:id` | Remove um herói |

---

## 📦 Exemplo de Payload

**POST /api/herois**

```json
{
  "nome": "Tracer",
  "funcao": "Dano",
  "dificuldade": 2,
  "descricao": "Especialista em flanquear com alta mobilidade.",
  "foto": "https://exemplo.com/tracer.jpg"
}
```

**Campos obrigatórios:** `nome`, `funcao`, `dificuldade`, `descricao`

**Valores válidos para `funcao`:** `Tanque`, `Dano`, `Suporte`

**Valores válidos para `dificuldade`:** `1`, `2` ou `3`

---

## ✅ Testando a API

Acesse no navegador após subir o servidor:

```
http://localhost:3000
```

Resposta esperada:
```json
{ "mensagem": "API de Heróis Overwatch funcionando!" }
```
