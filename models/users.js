const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

userSchema.statics.insertUser = async function ({ userName, password }) {
  const user = new this({
    userName,
    password,
  });
  return user.save();
};

userSchema.statics.fetchUserByUsername = async function (userName) {
  return this.findOne({ userName });
};

const User = mongoose.model("User", userSchema, "users");

module.exports = User;
