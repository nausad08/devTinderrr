const express = require("express");
const { adminAuth,userAuth } = require("./middlewares/auth");

const app = express();

// handle the auth middleware for all get put post requests

app.use("/admin",adminAuth)

app.get("/user",userAuth,(req,res)=>{
    res.send("All data sent")
})

app.get("/admin/getAllData",(req,res,next)=>{

    res.send("All data sent")
})
app.get("/admin/deleteAllUser",(req,res,next)=>{
    res.send("deleted all user")
})
app.listen(7777,()=>{
    console.log("server in run sucessfully on port 7777....")
})