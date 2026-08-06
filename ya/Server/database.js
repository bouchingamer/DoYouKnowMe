const mongoose = require("mongoose");

mongoose.connect(
    "mongodb://127.0.0.1:27017/doyouknowme"
)
.then(() => {
    console.log("Database connected");
})
.catch((error) => {
    console.log("Database error:", error);
});