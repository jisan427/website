const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  role: { type: String, default: "user" } // "admin" or "user"
});

module.exports = mongoose.model('User', UserSchema);