// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import tasksRouter from './routes/tasks.js'; // Importando as rotas que criamos

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = 'mongodb://127.0.0.1:27017/todo-db'; // Endereço do banco local

// Configurações (Middlewares)
app.use(cors());
app.use(express.json());

// Conexão com o Banco de Dados
mongoose.connect(MONGODB_URI)
    .then(() => console.log('Conectado ao MongoDB'))
    .catch(err => console.error('❌ Erro ao conectar ao MongoDB:', err));

// Usar as rotas de tarefas
app.use('/api/tasks', tasksRouter);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor a correr em http://localhost:${PORT}`);
});
