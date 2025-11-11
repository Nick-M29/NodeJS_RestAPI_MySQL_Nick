import express from 'express';

import booksRoutes from './routes/books.routes.js';

import indexRoutes from './routes/index.routes.js';

const app = express();

app.use(express.json());

app.use(indexRoutes);
app.use('/api',booksRoutes);

app.use((req, res, next) => {
  res.status(404).json({ message: 'EndPoint Not found' });
});

export default app;