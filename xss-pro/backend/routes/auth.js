const express = require('express');
const router = express.Router();
const User = require('../models/user');
const jwt = require('jsonwebtoken');
const SECRET = "xsssecret";

// Register
router.post('/register', async (req,res)=>{
  const user = new User(req.body);
  await user.save();
  res.json({msg:"User created"});
});

// Login
router.post('/login', async (req,res)=>{
  const user = await User.findOne(req.body);
  if(!user) return res.status(400).send("Invalid credentials");
  const token = jwt.sign({id:user._id, role:user.role}, SECRET);
  res.json({token});
});

module.exports = router;