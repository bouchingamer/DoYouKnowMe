const mongoose = require("mongoose");


const UserSchema = new mongoose.Schema({

    username:{
        type:String,
        unique:true
    },

    email:{
        type:String,
        unique:true
    },

    password:String,


    bio:{
        type:String,
        default:"Hello! Welcome to my profile."
    },


    avatar:{
        type:String,
        default:"default-avatar.png"
    },


    banner:{
        type:String,
        default:"default-banner.png"
    },


    links:{
        type:Array,
        default:[]
    },


    interests:{
        type:Array,
        default:[]
    },


    created:{
        type:Date,
        default:Date.now
    }

});


module.exports = mongoose.model(
    "User",
    UserSchema
);