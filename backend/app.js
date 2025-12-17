const express = require("express");
const db = require("./utils/db.connection");
const productRoute = require("./routes/productRoute")
const path = require("path");

const app = express();


const cors = require("cors");
app.use(cors());

app.use(express.json());



app.use(express.static(path.join(__dirname,'public')))



app.get("/", (req,res)=>{
    
    res.send("Hello world");
})

app.use("/product", productRoute);


db.sync({force:false})
.then(()=>{
app.listen(8000, ()=>{
    console.log("server is running...");
})
}).catch((err)=>{
    console.log(err);
})



