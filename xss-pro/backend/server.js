const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://hack07baby_db_user@admin:))9HACKtivist-90-login_from-798&&-@cluster0.mongodb.net/xss-pro?retryWrites=true&w=majority', {
useNewUrlParser: true,
useUnifiedTopology: true
})
.then(()=> console.log("MongoDB connected"))
.catch(err => console.log(err));
