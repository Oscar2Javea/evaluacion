const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// rutas GET
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/page2', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'page2.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});