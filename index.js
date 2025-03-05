const express=require("express");
const { link } = require("fs");
const app=express();
const port=8060;
const path=require("path");
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,"public")));
app.listen(port,()=>{
console.log("Your Server is connected now.")});
app.get("/server",(req,res)=>{
    res.send("Your Server is working Properly.");
});
let posts=[{
    id:"100",
    username:"Dev",
    link:"D:\REST\photos\pexels-samad-ismayilov-231721-804009.jpg",
    content:"Hello how are you all!",
},
{   id:"101",
    username:"Aniket",
    link:"D:\REST\photos\pexels-jeffreyreed-769733.jpg",
    content:"Hello how are you all!",
},
{   id:"102",
    username:"Anupam",
    link:"D:\REST\photos\pexels-italo-melo-881954-2379004.jpg",
    content:"Hello how are you all!"
},
{   id:"103",
    username:"Aditya",
    link:"D:\REST\photos\pexels-olly-832998.jpg",
    content:"Hello how are you all!"
},
{   id:"104",
    username:"Alok",
    link:"D:\REST\photos\pexels-jeffreyreed-769733.jpg",
    content:"Hello how are you all!"
},
{   id:"105",
    username:"Shresth",
    link:"D:\REST\photos\pexels-olly-839011.jpg",
    content:"Hello how are you all!"
}];
app.get("/post",(req,res)=>{
    res.render("index.ejs",{posts})

});
app.get("/post/new",(req,res)=>{
    res.render("new.ejs")

});
app.post("/post",(req,res)=>{
    let {username,content,id}=req.body;
    posts.push({username,content,id});
    res.redirect("/post");


});
app.get("/post/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=> id === p.id);
    res.render("view.ejs",{ post });
    console.log("id section is working");

});
app.get("/post/:id/update",(req,res)=>{
    let {username,content,id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("update.ejs",{post});
});
app.patch("/post/:id",(req,res)=>{
    let {username,content,id}=req.params;
    let post=posts.find((p)=>id===p.id);
    let newcontent=req.body.content;
    post.content=newcontent;
    res.redirect("/post");
});
app.delete("/post/:id",(req,res)=>{
    let {username,content,id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    console.log("Deleted");
    res.redirect("/post");
});





