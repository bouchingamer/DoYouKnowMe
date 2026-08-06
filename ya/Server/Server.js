const express = require("express");
const cors = require("cors");

require("./database");


const app = express();


app.use(cors());

app.use(express.json());





app.use(
    "/api/auth",
    require("./routes/auth")
);


app.use(
    "/api/profile",
    require("./routes/profile")
);


app.use(
    "/api/edit",
    require("./routes/edit")
);


app.use(
    "/api/public",
    require("./routes/public")
);





app.get("/", (req,res)=>{

    res.json({

        name:"DoYouKnowMe API",

        status:"Online"

    });

});





app.listen(3000,()=>{

    console.log(
        "Server running on http://localhost:3000"
    );

});