

const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type: String,
    },
    password:{
        type: String,
    },
    phoneNumber :{
        type: Number,
    },
    email :{
        type: String,
    }
})

module.exports = mongoose.model("user", userSchema)