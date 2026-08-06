const router = require("express").Router();

const jwt = require("jsonwebtoken");

const User = require("../models/User");



router.get("/", async(req,res)=>{


try{


const token =
req.headers.authorization;



const decoded =
jwt.verify(
token,
"DOYOUKNOWME_SECRET"
);



const user =
await User.findById(decoded.id)
.select("-password");



res.json({

success:true,

user

});


}catch(error){


res.json({

success:false,

message:"Invalid token"

});


}



});



module.exports = router;