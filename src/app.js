const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000

// Middleware to parse JSON request bodies
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Welcome to the Gastro Ops API!')
})

app.use('/tasks', require('./routes/tasks'))

app.listen( PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

