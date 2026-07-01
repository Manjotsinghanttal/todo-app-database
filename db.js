const mongoose = require("mongoose");
const { stringify } = require("node:querystring");
const schema = mongoose.Schema;

//userSchema

const userSchema = new schema({
    firstName:String,
    lastName:String,
    email:String,
    password:String
})

const todoSchema = new schema({
    id:schema.Types.ObjectId,
    todo:String,
    completeFlag:Boolean
})

const userModel = mongoose.model("user",userSchema);
const todoModel = mongoose.model("todo",todoSchema);

module.exports = {
    userModel,
    todoModel
}

