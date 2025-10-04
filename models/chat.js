const mongoose = require("mongoose");
const ChatSchema = new mongoose.Schema({
    from:{
        type: String,
        required: [true, "There should be somebody to send a message"]
    },
    to:{
        type: String,
        required: [true, "There should be somebody to receive a message"]
    },
    message: {
        type: String,
    }, 
    created_on:{
        type: Date,
        required: true
    },
});
const Chat = mongoose.model("Chat", ChatSchema);
module.exports = Chat;