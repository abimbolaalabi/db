const express = require('express')
const cors = require('cors');

require("dotenv").config();

const router = require('./routes/userRoutes')

const live_url = process.env.MONGO_URI;     
const local_url ="mongodb://localhost:27017/userDB"

//create express app
const app = express();
const port = process.env.PORT || 7777;
app.use(cors())
app.use(express.json())


//mongoose connection
const mongoose = require('mongoose')
mongoose.connect(live_url)
.then(() => console.log("Mongodb connected"))
.catch(error => console.error("Connection err :", error));


//use routes
app.use("/api", router)


app.get('/', (req, res)=> {
    res.send("api is ready for usage")
})

app.listen(port, ()=> {
    console.log(`server is running on port ${port}`)
})