import { v4 as uuidv4 } from 'uuid';


export type Todo = {
    id: string;
    title: string;
    completed: boolean;
    createdAt: string; // ISO
    updatedAt?: string; // ISO
};


// Simple in-memory store
const todos: Todo[] = [];


export function listTodos(): Todo[] {
    return todos;
}


export function getTodo(id: string): Todo | undefined {
    return todos.find(t => t.id === id);
}


export function createTodo(title: string): Todo {
    const todo: Todo = { id: uuidv4(), title, completed: false, createdAt: new Date().toISOString() };
    todos.push(todo);
    return todo;
}


export function updateTodo(id: string, data: Partial<Pick<Todo, 'title' | 'completed'>>): Todo | undefined {
    const t = getTodo(id);
    if (!t) return undefined;
    if (typeof data.title === 'string') t.title = data.title;
    if (typeof data.completed === 'boolean') t.completed = data.completed;
    t.updatedAt = new Date().toISOString();
    return t;
}


export function deleteTodo(id: string): boolean {
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return false;
    todos.splice(idx, 1);
    return true;
}


// helper to seed example data (optional)
export function seedExample() {
    createTodo('Learn TypeScript');
    createTodo('Write REST API');
}