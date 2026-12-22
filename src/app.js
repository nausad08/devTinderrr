const express = require("express");
const { adminAuth,userAuth } = require("./middlewares/auth");

const app = express();

app.use("/",(err,req,res)=>{
    if(err){
        res.status(500).send("something went wrong")
    }
})
app.get("/getUserData",(req,res)=>{
    try{
        throw new Error("dfhbrf")

    }catch(err){
        res.status(500).send("something went wrong pleasr support contact team")
    }
})

app.use("/",(err,req,res)=>{
    if(err){
        res.status(500).send("something went wrong")
    }
})

app.listen(7777,()=>{
    console.log("server in run sucessfully on port 7777....")
})