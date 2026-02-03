const express = require("express");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());

const registerRoute = require("./routes/routes.register");

app.use("/api", registerRoute);






app.listen(5000, "0.0.0.0" ,() =>{
    console.log("server runing on 5000");
    
})