import express from 'express';
import todosRouter from './routes/todos';
import { seedExample } from './model/todo';


const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());


app.get('/', (_, res) => res.json({ message: 'ToDo API is running' }));


app.use('/todos', todosRouter);


// seed data in dev
if (process.env.NODE_ENV !== 'production') seedExample();


app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});