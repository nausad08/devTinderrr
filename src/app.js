const express = require("express");

const app = express();

// rerquest handler

app.get("/user",
    (req,res,next)=>{
    console.log("handling the route user1 !!")
    // res.send("first response")
    next()
    },
    (req,res,next)=>{
        console.log("handling route 2");
        // res.send("response 2")
        next()
    },
    (req,res,next) => {
        console.log("route handle 3");
        // res.send("response 3")
        next()
    },
    (req,res,next) => {
        console.log("route handle 4");
        res.send("response 4")
    },
    


),


app.listen(7777,()=>{
    console.log("server in run sucessfully on port 7777....")
})