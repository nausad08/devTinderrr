 const adminAuth = (req,res,next)=>{
    console.log("admin auth is getting checked")
    const token = "xyz";
    const isAuthorized = token === "xyz";
    if(!isAuthorized){
        res.status(401).send("unauthorized access")
    }
    else{
        next()
    }
}

const userAuth = (req,res,next)=>{
    console.log("admin auth is getting checked")
    const token = "xyz";
    const isAuthorized = token === "xyz";
    if(!isAuthorized){
        res.status(401).send("unauthorized access")
    }
    else{
        next()
    }
}
module.exports = {
adminAuth,
userAuth
};