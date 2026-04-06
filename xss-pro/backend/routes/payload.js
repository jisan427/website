const router = require('express').Router();
const Payload = require('../models/payload');

// Get all payloads
router.get('/', async (req,res)=>{
  const data = await Payload.find();
  res.json(data);
});

// Rate payload
router.post('/rate/:id', async (req,res)=>{
  const p = await Payload.findById(req.params.id);
  if(!p) return res.status(404).send("Not found");
  p.rating += 1;
  await p.save();
  res.json(p);
});

module.exports = router;