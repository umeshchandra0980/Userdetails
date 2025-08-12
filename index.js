const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const app = express()

dotenv.config()
app.use(express.json())
app.listen(4000,() => console.log("running in 4000"))
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('DB Connected'))
.catch((err) => {console.log('DB Connection Failed ',err)
process.exit(1)})

const userSchema = new mongoose.Schema({

    name:String,
    email:String
})
const User = mongoose.model('User', userSchema)
app.get('/users', async (req, res) => {
    try {
      const users = await User.find() // returns plain JS objects (Mongoose documents)
      res.json(users) // safe to serialize
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  })
  
app.post('/users',(req,res) => {
    const {name,email} = req.body
    try {
    const user = new User({name,email})
    user.save()
    res.status(201).json({message:'User Created'})
}
    catch (err) { 
        console.log("error in users api")
        return res.status(500).json({ message: 'Internal server error' });
     }

  
})