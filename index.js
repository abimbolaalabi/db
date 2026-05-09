const express = require('express')

const app = express();

const port = 7777;
const cors = require('cors');
const mongoose = require('mongoose')
mongoose.connect("mongodb://localhost:27017/AuthenticationDB")
.then(() => console.log("Mongodb connected"))
.catch(err => console.err("Connection err :", err));

app.use(express.json())
app.use(cors())


app.get('/', (req, res)=> {
    res.send("api is ready for usage")
})

app.listen(port, ()=> {
    console.log(`server is running on port ${port}`)
})