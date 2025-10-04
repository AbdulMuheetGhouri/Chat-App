const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}
main().then((res)=>{
    console.log("Connection Successfull.");
}).catch((err)=>{
    console.log("Error Found");
})

Chat.insertMany([
  {
    from: "Ali",
    to: "Ahmed",
    message: "Hey Ahmed, how are you?",
    created_on: new Date("2025-09-01T10:15:00Z")
  },
  {
    from: "Ahmed",
    to: "Ali",
    message: "I’m good bro, what about you?",
    created_on: new Date("2025-09-01T10:16:00Z")
  },
  {
    from: "Sara",
    to: "Fatima",
    message: "Let’s meet tomorrow at 5 pm.",
    created_on: new Date("2025-09-02T14:00:00Z")
  },
  {
    from: "Fatima",
    to: "Sara",
    message: "Sure! I’ll be there.",
    created_on: new Date("2025-09-02T14:05:00Z")
  },
  {
    from: "Bilal",
    to: "Usman",
    message: "Did you complete the project?",
    created_on: new Date()
  },
  {
    from: "Usman",
    to: "Bilal",
    message: "Not yet, will finish by tonight inshaAllah.",
    created_on: new Date()
  },
  {
    from: "Ayesha",
    to: "Hamza",
    message: "Happy Birthday Hamza 🎉",
    created_on: new Date()
  },
  {
    from: "Hamza",
    to: "Ayesha",
    message: "Thank you so much 😊",
    created_on: new Date()
  },
  {
    from: "Zain",
    to: "Musa",
    message: "Bro, are you coming to the match?",
    created_on: new Date()
  },
  {
    from: "Musa",
    to: "Zain",
    message: "Yes, I’ll join after Maghrib.",
    created_on: new Date()
  }
]
).then((res)=>{
    console.log("Inserted",res);
})
