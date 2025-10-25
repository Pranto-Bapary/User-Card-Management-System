const express = require('express')
const router = require('./Router/Router')
const cors = require('cors')
const { dbConnection } = require('./utils/databaseConnection')
const app = express()
const port = 3000
app.use(cors());
app.use(express.json())
app.use("/api",router)


app.listen(port, ()=>{
    console.log(`App is listening on port ${port}`)
    dbConnection()
})

// username: prantobapary01_db_user
// password: zVmjHkr31wgEdEEO
