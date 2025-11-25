const express=require('express');
const mongoose=require('mongoose');
const app=express();
const port=3000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api/blogs",require("./routes/blog_route"));
app.use("/api/users",require("./routes/user_route"));

app.get("/",(req,res)=>{
    res.json({message:"ok"})
})

mongoose.connect("mongodb://127.0.0.1:27017/test")
.then(()=>console.log("db connected"))

app.listen(port,()=>{
    console.log("server started");
})