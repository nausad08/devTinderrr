const express = require("express");

const app = express();

// rerquest handler

// for dynamic 
app.get("/user/:userId/:name/:password", (req,res)=>{
    console.log(req.params)
    res.send({firstname:"Nausad",lastName:"Mondal"});
});

// app.get("/user", (req,res)=>{
//     console.log(req.query)
//     res.send({firstname:"Nausad",lastName:"Mondal"});
// });

app.post("/user",(req,res)=>{
    console.log(req.body);
    res.send("Data sucessfully saved to the database")

});

app.delete("/user",(req,res)=>{
    res.send("Deleted sucessfully!!!")
})


// app.use("/test",(req,res)=>{
//     res.send("test test test!!!")
// })

// app.use("/hello",(req,res)=>{
//     res.send("hello hello from the server!!!")
// })

// app.use("/",(req,res)=>{
//     res.send("hello from the dashboad!!!")
// }) 

app.listen(7777,()=>{
    console.log("server in run sucessfully on port 7777....")
})