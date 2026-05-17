const express = require('express')
const cors = require('cors');

const router = require('./routes/userRoutes')

const live_url = 
"mongodb+srv://ibrahimade92_db_user:Abimbola_532@cluster0.djovoya.mongodb.net/UserDb?appName=Cluster0"
const local_url ="mongodb://localhost:27017/userDB"

//create express app
const app = express();
const port = 7777;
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