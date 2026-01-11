// routes/tasks.js
import express from 'express';
import Task from '../models/Task.js';

const router = express.Router();

// 1. Pegar todas as tarefas
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Criar nova tarefa
router.post('/', async (req, res) => {
    const task = new Task({
        title: req.body.title
    });
    try {
        const newTask = await task.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 3. Pegar uma tarefa única por ID
router.get('/:id', getTask, (req, res) => {
    res.json(res.task);
});

// 4. Atualizar tarefa (mudar título ou marcar como feita)
router.patch('/:id', getTask, async (req, res) => {
    if (req.body.title != null) {
        res.task.title = req.body.title;
    }
    if (req.body.completed != null) {
        res.task.completed = req.body.completed;
    }
    try {
        const updatedTask = await res.task.save();
        res.json(updatedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 5. Deletar tarefa
router.delete('/:id', getTask, async (req, res) => {
    try {
        await res.task.deleteOne(); // Atualizado para Mongoose moderno
        res.json({ message: 'Tarefa eliminada' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Middleware (Função ajudante para encontrar ID no banco)
async function getTask(req, res, next) {
    let task;
    try {
        task = await Task.findById(req.params.id);
        if (task == null) {
            return res.status(404).json({ message: 'Tarefa não encontrada' });
        }
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
    res.task = task;
    next();
}

export default router;
