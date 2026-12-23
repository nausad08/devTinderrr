 const mongoose = require("mongoose");

 const connnectDB = async() =>{
    await mongoose.connect(
        "mongodb+srv://nausad1234:lHrTbrvjHpQ3U19K@cluster0.pxmb9s5.mongodb.net/"
    );
 };

 connnectDB()
   .then(()=>{
     console.log("Database cconnnecct successfully")
   })
   .catch((err) =>{
    console.error("Databasee  connot be connected !!!")
   });


 