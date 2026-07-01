const express = require("express");
const app = express();
const {userRouter} = require("./route/user.js")
const {todoRouter} = require("./route/todo.js")

app.use(express.json());

//routehandlers
app.use('api/v1/user',userRouter);
app.use('api/v1/todo',todoRouter);

app.listen(3000);