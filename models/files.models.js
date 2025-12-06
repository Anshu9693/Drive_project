const mongoose = require("mongoose");

const fileSchema = mongoose.Schema({
    path:{
        type:String,
        required:[true,"path is required"]
    },
    originalname:{
        type:String,
        required:[true,"original name is required"]
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:[true,"user is required"]
    }

})


const file = mongoose.model("file",fileSchema);

module.exports = file;