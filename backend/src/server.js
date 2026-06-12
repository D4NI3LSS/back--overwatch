require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDatabase = require('./config/database');
const heroiRoutes = require('./routes/heroiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDatabase();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Heróis Overwatch funcionando!' });
});

app.use('/api', heroiRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
