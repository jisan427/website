const mongoose = require('mongoose');

const PayloadSchema = new mongoose.Schema({
  name: String,
  category: String,
  payload: String,
  rating: { type: Number, default: 0 }
});

module.exports = mongoose.model('Payload', PayloadSchema);