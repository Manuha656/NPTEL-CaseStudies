const express = require('express');
const app = express();
const eventsRouter = require('./routes/events');
const contactRouter = require('./routes/contact');

app.use(express.json());

app.use('/events',eventsRouter);

app.use('/contact',contactRouter);

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('Welcome to Greenfield Community Center!');
});

const port = 3000;
app.listen(port, () => {
  console.log(`Community Center server running at http://localhost:${port}`);
});
