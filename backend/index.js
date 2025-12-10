const express = require('express');
const cors = require('cors');
const path = require('path');
const dayRoutes = require('./routes/dayRoutes');
const logger = require('./middleware/logger');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(cors());

// Статические файлы (для React)
app.use(express.static(path.join(__dirname, 'public')));

// API маршруты (ОБЯЗАТЕЛЬНО ДО catch-all!)
app.use('/api/day', dayRoutes);

// Catch-all для React — ИСПРАВЛЕННЫЙ вариант (без '*')
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});