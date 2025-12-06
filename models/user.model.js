const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    minlength: [5, "Username must be at least 3 characters"],
    maxlength: [30, "Username must be less than 30 characters"],
    unique: true
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    unique: true,
    lowercase: true,
    
  },

  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters"],  // hides password from queries by default
  }
},
{
  timestamps: true   // adds createdAt & updatedAt
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
