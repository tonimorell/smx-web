import express from 'express';
import pg from 'pg';
// import cors from 'cors';
// import { v4 as uuidv4 } from 'uuid';

const app = express();
// app.use(cors());

const PORT = 3000;

const { Pool } = pg;
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.listen(PORT, () => console.log(`Server ready on localhost:${PORT}`));

// middlewares to read body requests
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve all /public files under '/'
app.use(express.static('public'));

// Serve all /public files under '/hello'
app.use('/hello', express.static('public'));

app.get('/products', async (req, res) => {
  const { rows } = await pool.query('SELECT id, title, price FROM products ORDER BY id');
  res.json(rows);
});

app.get('/products/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT id, title, price FROM products WHERE id = $1', [req.params.id]);
  if (rows.length === 0) {
    return res.status(404).send(`Product ${req.params.id} not
found`);
  }
  res.json(rows[0]);
});

app.get('/users', async (req, res) => {
  const { rows } = await pool.query('SELECT id, name, email FROM users ORDER BY id');
  res.json(rows);
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.get('/users/:id/orders', async (req, res) => {
  const { rows } = await pool.query(
    `SELECT o.id, o.quantity, p.title, p.price
    FROM orders o JOIN products p ON o.product_id = p.id
    WHERE o.user_id = $1
    ORDER BY o.id`,
    [req.params.id],
  );
  res.json(rows);
});

app.post('/orders', async (req, res) => {
  const { user_id, product_id, quantity = 1 } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO orders (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING id',
      [user_id, product_id, quantity],
    );
    res.status(201).json({ id: rows[0].id, user_id, product_id, quantity });
  } catch (err) {
    res.status(400).send(`Bad request: ${err.message}`);
  }
});

app.listen(3000, () => console.log('Server ready on http://localhost:3000'));
