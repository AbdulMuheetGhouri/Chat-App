// 📦 Required Modules
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
require("dotenv").config(); // <-- Add this line

// ⚙️ Middleware Setup
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

// 🖼️ EJS Setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// 🌐 MongoDB Connection
async function main() {
  const dbURL = process.env.DB_URL || "mongodb://127.0.0.1:27017/whatsapp";
  await mongoose.connect(dbURL);
}

main()
  .then(() => console.log("✅ MongoDB connected successfully."))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// 🚀 Port Setup
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});

// 🏠 Default Route
app.get("/", (req, res) => {
  res.send("<h1>Route is Working...</h1>");
});

// 📜 Get All Chats
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  res.render("index.ejs", { chats });
  console.log(chats);
});

// ➕ New Chat Page
app.get("/chats/new", (req, res) => {
  res.render("New.ejs");
});

// 📨 Post New Chat
app.post("/chats", async (req, res) => {
  let { from, to, message } = req.body;
  let newchat = new Chat({
    from,
    to,
    message,
    created_on: new Date(),
  });

  await newchat.save();
  console.log("💬 Chat Added");
  res.redirect("/chats");
});

// ✏️ Edit Chat
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("Update.ejs", { chat });
});

// 💾 Update Chat
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { message: msg } = req.body;
  await Chat.findByIdAndUpdate(id, { message: msg });
  res.redirect("/chats");
});

// ❌ Delete Chat
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  await Chat.findByIdAndDelete(id);
  console.log("🗑️ Chat Deleted");
  res.redirect("/chats");
});
