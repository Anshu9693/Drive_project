const express = require("express");
const app = express();
const userRouter = require("./routes/user.routes");
const Router = require("./routes/index.routes")
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
dotenv.config();
connectDB()



app.set("view engine" , "ejs")


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}))



app.use("/user",userRouter)
app.use(Router);


app.listen(3000,()=>{
    console.log("server is running on the port 3000");
})