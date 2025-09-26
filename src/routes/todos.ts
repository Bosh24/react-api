import express from 'express';
import { listTodos, getTodo, createTodo, updateTodo, deleteTodo } from '../model/todo';


const router = express.Router();


// GET /todos
router.get('/', (req, res) => {
    res.json(listTodos());
});


// GET /todos/:id
router.get('/:id', (req, res) => {
    const t = getTodo(req.params.id);
    if (!t) return res.status(404).json({ error: 'Not found' });
    res.json(t);
});


// POST /todos
router.post('/', (req, res) => {
    const { title } = req.body;
    if (!title || typeof title !== 'string') return res.status(400).json({ error: 'title is required' });
    const todo = createTodo(title.trim());
    res.status(201).json(todo);
});


// PUT /todos/:id
router.put('/:id', (req, res) => {
    const { title, completed } = req.body;
    const updated = updateTodo(req.params.id, { title, completed });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
});


// DELETE /todos/:id
router.delete('/:id', (req, res) => {
    const ok = deleteTodo(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
});


export default router;