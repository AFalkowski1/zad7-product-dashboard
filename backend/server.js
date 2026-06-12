const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

let items = [
  { id: 1, name: 'Laptop', price: 4000 },
  { id: 2, name: 'Monitor', price: 800 }
];

app.use(cors());
app.use(express.json());

app.get('/items', (req, res) => {
  res.json(items);
});

app.post('/items', (req, res) => {
  const { name, price } = req.body;
  const id = items.length ? items[items.length - 1].id + 1 : 1;
  const newItem = { id, name, price: Number(price) };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.get('/stats', (req, res) => {
  const instanceId = process.env.HOSTNAME || 'local-instance';
  res.json({
    totalItems: items.length,
    instanceId
  });
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
