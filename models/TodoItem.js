const mongoose = require("mongoose");
const todoItemSchema =  mongoose.Schema({
    task : {
        type : String,
        required : true
    },
    completed : {
        type : Boolean,
        default : false
    },
    date : {
        type : Date,
        required : true
    }
}, {timestamps : true});
module.exports = mongoose.model("TodoItem", todoItemSchema);