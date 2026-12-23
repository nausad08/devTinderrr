const express = require("express");
const connnectDB  = require("./config/database")
const app = express();
const User = require("./models/user")

app.use(express.json())


app.post("/signup", async(req,res)=>{

    console.log(req.body)
    // creating a new instance for user model
    const user = new User(req.body);
    try{
        await user.save();
        res.send("User added sucessfully");
    }catch(err){
        res.status(400).send("Error saving the user " + err.message);
    }
    
});


connnectDB()
   .then(()=>{
     console.log("Database cconnnecct successfully")
     app.listen(7777, ()=>{
        console.log("Server in running successfully on port 7777 ... ")
     })
   })
   .catch((err) =>{
    console.error("Databasee  connot be connected !!!")
   });




// URI="mongodb+srv://nausad1234:lHrTbrvjHpQ3U19K@cluster0.pxmb9s5.mongodb.net/"