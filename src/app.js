const express = require("express");
const connnectDB  = require("./config/database")
const app = express();
const User = require("./models/user")

app.use(express.json());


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


// get user by email
app.get("/user",async(req,res)=>{
    const useremail = req.body.emailId
    console.log(useremail)
    try{
        const user = await User.findOne({emailId:useremail})
       
        if(!user){
            res.status(400).send("User not found")
        }
        else{
            res.send(user)
        }
        //const user await User.find({emailId:useremail});
        // if(user.length=== 0){
        //     res.status(400).send("User not foud");
        // }
        // else{
        //     res.send(user)
        // }

    }catch(err){
        res.status(400).send("Something went wrong!!!")

    }
});

// delete a user from database
app.delete("/user",async(req,res)=>{
    const userId = req.body.userId;
    try{
        // const user = await User.findByIdAndDelete(_id:userId);
        const user = await User.findByIdAndDelete(userId);
        res.send("User deleted successfully..")

    }catch(err){
        res.status(400).send("Something went wrong")

    }

});
// get all user from database
app.get("/feed",async(req,res)=>{
    try{
        const users  = await User.find({});
        res.send(users);

    }catch(err){
        res.status(400).send("Something went wrong !!!");

    }

})

// update data of the user

app.patch("/user",async(req,res)=>{
    const userId = req.body.userId;
    const data = req.body;
    try{
        const user = await User.findByIdAndUpdate({_id:userId},data,{
            returnDocument:"after",
            runValidators:true
        });
        console.log(user);
        res.send("User updated Sucessfully..")

    }catch(err){
          res.status(400).send("Update Failed"+ err.message);        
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