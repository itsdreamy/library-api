import express from 'express';
import categoryRoutes from './routes/category.routes.js';
import bookRoutes from './routes/book.routes.js';
import memberRoutes from './routes/member.routes.js';
import { errorHandler } from './middleware/error.js';

const app = express();

app.use(express.json());

app.use('/api/categories', categoryRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route Not Found' }));
app.use(errorHandler);

export default app;