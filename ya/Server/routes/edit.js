const router = require("express").Router();

const jwt = require("jsonwebtoken");

const User = require("../models/User");


router.put("/", async(req,res)=>{


try{


const token = req.headers.authorization;


const decoded = jwt.verify(
    token,
    "DOYOUKNOWME_SECRET"
);



const user = await User.findById(
    decoded.id
);



user.username =
req.body.username || user.username;


user.bio =
req.body.bio || user.bio;



await user.save();



res.json({

success:true,

message:"Profile updated!"

});


}
catch(error){


res.json({

success:false,

message:error.message

});


}


});


module.exports = router;