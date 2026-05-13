const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    username: {
      type: "String",
      required: true,
    },
    email: {
      type: "String",
      required: true,
      unique: true,
    },

    password: {
      type: "String",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
//create static function to encrypt password
//must use regular function arrow function will not work
userSchema.statics.signup = async function (username, email, password) {
  if (!email) {
    throw new Error("Email address Field be cannot be empty");
  }

  if (!password) {
    throw new Error("Password Field cannot be empty");
  }

  //(this) refers to the userSchema
  const exists = await this.findOne({ email });

  if (exists) {
    throw Error("You Already have an Account");
  }

  if (!validator.isEmail(email)) {
    throw Error("Email is invalid");
  }

  if (!validator.isStrongPassword(password)) {
    throw Error("Password is too weak");
  }

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  //(this refers to the userSchema)
  const user = await this.create({ username, email, password: hash });

  return user;
};

//static login method

userSchema.statics.login = async function (email, password) {
  if (!email) {
    throw new Error("Email cannot be empty");
  }

  if (!password) {
    throw new Error("Password cannot be empty");
  }

  const user = await this.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }
  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new Error("Password is Invalid");
  }

  return user;
};

//User is the name of the collection in the database
module.exports = mongoose.model("User", userSchema);
