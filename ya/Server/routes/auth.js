const router = require("express").Router();

const User = require("../models/User");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");


// SIGN UP

router.post("/signup", async(req,res)=>{

    try {


        const {
            username,
            email,
            password
        } = req.body;



        const existingUser = await User.findOne({
            email
        });


        if(existingUser){

            return res.json({

                success:false,

                message:"Account already exists"

            });

        }



        const hashedPassword =
        await bcrypt.hash(password,10);



        const user = new User({

            username,

            email,

            password:hashedPassword

        });



        await user.save();



        res.json({

            success:true,

            message:"Account created!"

        });



    } catch(error){

        res.json({

            success:false,

            message:error.message

        });

    }

});




// LOGIN

router.post("/login", async(req,res)=>{


    try {


        const {
            email,
            password
        } = req.body;



        const user =
        await User.findOne({email});



        if(!user){

            return res.json({

                success:false,

                message:"Account not found"

            });

        }



        const match =
        await bcrypt.compare(
            password,
            user.password
        );



        if(!match){

            return res.json({

                success:false,

                message:"Incorrect password"

            });

        }



        const token =
        jwt.sign(

            {
                id:user._id
            },

            "DOYOUKNOWME_SECRET",

            {
                expiresIn:"7d"
            }

        );



        res.json({

            success:true,

            message:"Login successful",

            token

        });



    } catch(error){


        res.json({

            success:false,

            message:error.message

        });


    }


});



module.exports = router;