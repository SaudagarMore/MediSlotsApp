//appp configuration
const express=require("express");
const cors=require("cors");
const bodyParser=
require("body-parser");
require("dotenv").config();

const app=express();
app.use(cors());
app.use(bodyParser.json());

//routes Configuration
app.use("/users",require("./routes/user"));
app.use("/doctors",require("./routes/doctor"));
app.use("/appoinements",require("./routes/appointment"))
app.use("/payments",require("./routes/payment"))

//node App  port configuration
app.listen(process.env.PORT,()=>{
console.log("server Running on port:"+process.env.PORT);
});

