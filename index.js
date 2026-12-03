import express from 'express';

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
  res.send('This is the home page');
});

app.get('/greeting', (req, res) => {
  res.send('Hello from /greeting');
});

app.post('/greeting', (req, res) => {
  res.send('POST /greeting received');
});

// Enviamos HTML en la respuesta
app.get('/portada', (req, res) => {
  res.send('<h1>Hello</h1><p>My first web with Express</p>');
});

// Enviamos JSON en la respuesta
app.get('/api/product', (req, res) => {
  res.json({ id: 1, title: 'Monitor 27', price: 300 });
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => console.log(`Server ready on localhost:${PORT}`));
