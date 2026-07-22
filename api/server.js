const express = require('express');
const cors = require('cors');
const contactHandler = require('./contact');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/healthz', (req, res) => res.status(200).json({ ok: true }));

app.post('/api/contact', contactHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`portfolio-api listening on ${PORT}`));
