const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));


async function main () {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}
main().then((res)=>{
    console.log("Connection built successfully.");
}).catch((err)=>{
    console.log("Error Found.");
})

app.listen(8080, ()=>{
    console.log("Listening...");
});

app.get("/",(req,res)=>{
    res.send("<h1>Route is Working...</h1>");
});

// index route for getting all chats.
app.get("/chats", async (req,res)=>{
    let chats = await Chat.find();
    res.render("index.ejs",{chats});
    console.log(chats);
});

// new chat route
app.get("/chats/new",(req,res)=>{
    res.render("New.ejs");
});

app.post("/chats",(req,res)=>{
    let {from,to,message} = req.body;
    let newchat = new Chat({
        from: from,
        to: to,
        message: message,
        created_on: new Date()
    });
    newchat.save().then((res)=>{
        console.log("chat was added");
    });

    res.redirect("/chats");
});

// delete chat route.

app.delete("/chats/:id", async (req,res)=>{

    let {id} = req.params;
    let dltdchat = await Chat.findByIdAndDelete(id);
    console.log(dltdchat);
    res.redirect("/chats");

});

// edit routing:
// (i): first redirect to editing mechanism.
app.get("/chats/:id/edit", async (req,res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id); 
    res.render("Update.ejs",{chat});
    console.log(chat);
});

// (ii): then post it on database and  then redirect to /chats.

app.put("/chats/:id", async (req,res)=>{
    let {id} = req.params;
    let {message: msg} = req.body;
    await Chat.findByIdAndUpdate(id, {message: msg});
    res.redirect("/chats");
});
