import express from 'express';

const app = express();

const PORT = 3000;

app.listen(PORT, () => console.log(`Server ready on localhost:${PORT}`));

// middlewares to read body requests
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('This is the home page. ' + 'Visit: localhost:3000/convert/?euros=100');
// });

// Query params
app.get('/greeting', (req, res) => {
  const name = req.query.name;
  res.send(`Hello, ${name}`);
});

// Request params
app.get('/products/:id', (req, res) => {
  const id = req.params.id;
  res.send(`You are viewing product ${id}`);
});

// Request body
app.post('/welcome/', (req, res) => {
  const name = req.body.name;
  res.send(`Hello, ${name}!`);
});

// Form send
app.get('/form', (req, res) => {
  res.send(`
    <form action="/process" method="post">
    <label>Name:</label>
    <input type="text" name="name">
    <button type="submit">Send</button>
    </form>
  `);
});

// Form data process
app.post('/process', (req, res) => {
  res.send(`Hello, ${req.body.name}!`);
});

app.get('/convert/', (req, res) => {
  const euros = Number(req.query.euros);
  const dollars = euros * 1.2;
  res.send(`
    <h2>Converter</h2>
    <p>${euros} EUR = ${dollars} USD</p>
  `);
});

// Serve all /public files under '/'
app.use(express.static('public'));

// Serve all /public files under '/hello'
app.use('/hello', express.static('public'));

app.use((req, res) => {
  res.status(404).send('Page not found');
});
