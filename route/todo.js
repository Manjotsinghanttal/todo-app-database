const express = require("express");
const jsonWebToken = require("jsonwebtoken");
const todoRouter = express.Router();
const {todoModel} = require("../db.js");
require('dotenv').config();
const jwt_secret = process.env.JWT_SECRET;
const z = require('zod');

todoRouter.post('/post-todo',authentication,async (req,res)=>{
    const id = req.body.id;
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

todoRouter.get('/get-todo',authentication,(req,res)=>{
    
})

todoRouter.put('/put-todo',authentication,(req,res)=>{
    
})

todoRouter.delete('/delete-todo',authentication,(req,res)=>{
    
})


function authentication(req,res,next){
    const token = req.headers.token;
    if(!token){
        return res.status(401).json({
            message:"token missing"
        })
    }
    try{
        const decodeInfo = jsonWebToken.verify(token, jwt_secret);
        req.body.id = decodeInfo.id;
        next();
    }catch(e){
        console.error(e);
        return res.status(403).json({ message: "authentication failed! please signin" });
    }
}

module.exports={
    todoRouter:todoRouter
}