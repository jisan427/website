const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1/xsspro', {
  useNewUrlParser:true,
  useUnifiedTopology:true
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/payload', require('./routes/payload'));

app.listen(3000, ()=> console.log("Server running on port 3000"));