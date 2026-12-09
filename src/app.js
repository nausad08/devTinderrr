const express = require("express");

const app = express();

// rerquest handler
app.use((req,res)=>{
    res.send("hello from the server!!!")
})

app.listen(7777,()=>{
    console.log("server in run sucessfully on port 7777....")
})