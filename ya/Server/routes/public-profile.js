const router = require("express").Router();

const User = require("../models/User");




router.get("/:username", async (req, res) => {

    try {

        const user = await User.findOne({
            username: req.params.username
        })
        .select("-password -email");


        if(!user){

            return res.json({

                success:false,

                message:"User not found"

            });

        }


        res.json({

            success:true,

            user

        });


    } catch(error) {


        res.json({

            success:false,

            message:error.message

        });


    }


});


module.exports = router;