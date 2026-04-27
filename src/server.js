const express = require('express');
const cors = require('cors');
require('dotenv').config();

const shelterRoutes = require('./routes/shelter.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/shelters', shelterRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});