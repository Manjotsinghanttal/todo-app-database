require('dotenv').config();
const express = require("express");
const jsonWebToken = require("jsonwebtoken");
const z = require('zod');
const {todoModel, userModel} = require("../db.js");
const jwt_secret = process.env.JWT_SECRET;
const todoRouter = express.Router();

//middleware

function authentication(req,res,next){
    const token = req.headers.token;
    if(!token){
        return res.status(401).json({
            message:"token missing"
        })
    }
    try{
        const decodeInfo = jsonWebToken.verify(token, jwt_secret);
        if(!decodeInfo){
            return;
        }
        req.id = decodeInfo.id;
        next();
    }catch(e){
        console.error(e);
        return res.status(403).json({ message: "authentication failed! please signin" });
    }
}

//endpoints

todoRouter.post('/post-todo',authentication,async (req,res)=>{
    const id = req.id;
    const todo = req.body.todo;
    const isComplete = false;

    if(!todo){
        return res.status(400).json({message:"Please enter a todo"});
    }
    try{
        await todoModel.create({
            id:id,
            todo:todo,
            isComplete:isComplete});

        res.status(200).json({message:"todo is created is sucessfully"});  
    }catch(e){
        console.error(e);
        return res.status(500).json({
            "message":"internal server error"
        })
    }
});

todoRouter.get('/get-todo',authentication,async (req,res)=>{
    const id = req.id;
    const todoObj = {};
    try{
        const todos = await todoModel.find({id:id});
        if(!todos){
            return res.status(404).json({message:"todo not found"});
        }
        console.log(todos)
        res.status(200).json({todos:todos});

    }
    catch(e){
        console.error(e);
        return res.status(500).json({message:"internal server error"})
    }

})

todoRouter.put('/put-todo',authentication,async(req,res)=>{
    try{
        const userId = req.id;
        const todoId = req.headers.todoid;
        const todo = await todoModel.findOne({_id:todoId,id:userId});
        const todoStatus = todo.isComplete;
            const updatedTodo = await todoModel.findOneAndUpdate(
            { _id: todoId, id: userId }, 
            { $set: { isComplete: !todoStatus } }, 
            { returnDocument: 'after' } 
        );

        return res.status(200).json({
            message:"todo is updated sucessfully",
            updatedTodo:updatedTodo
        });
    }
    catch(e){
        console.error(e);
        res.status(500).json({message:"internal server error"})
    }

})

todoRouter.delete('/delete-todo', authentication, async (req, res) => {
 try {
        const userId = req.id;
        const todoId = req.headers.todoid; // Read specific todo identifier from headers

        if (!todoId) {
            return res.status(400).json({ message: "Todo ID header missing" });
        }

        const deletedTodo = await todoModel.findOneAndDelete({ _id: todoId, id: userId });

        if (!deletedTodo) {
            return res.status(404).json({ message: "todo not found or unauthorized" });
        }

        return res.status(200).json({ 
            message: "Todo deleted successfully", 
            todo: deletedTodo 
        });

    } catch (e) {
        console.error(e);
        return res.status(500).json({ message: "internal server error" });
    }
});

module.exports={
    todoRouter:todoRouter
}