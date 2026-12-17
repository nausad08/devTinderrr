const express = require("express");

const app = express();

// rerquest handler



app.use("/test",(req,res)=>{
    res.send("test test test!!!")
})

app.use("/hello",(req,res)=>{
    res.send("hello hello from the server!!!")
})

app.use("/",(req,res)=>{
    res.send("hello from the dashboad!!!")
}) 

app.listen(7777,()=>{
    console.log("server in run sucessfully on port 7777....")
})