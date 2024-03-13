const User = require("../modules/User.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res, next) => {
  const { username, password, email } = req.body;
  try {
    const user = await User.findOne(email);
    if (user) {
      return response
        .status(400)
        .json({ message: "Bu maile ait bir kullanıcı bulunmaktadır.." });
    }
    if (password.length < 6) {
      return response
        .status(400)
        .json({ message: "Parolanız 6 karakterden büyük olmak zırundadır.." });
    }

    const passwordHash= await bcrypt.hash(password, 12)

    const newUser = await User.create({...req.body, password: passwordHash})

    const token = await jwt.sign({id:newUser._id, isAdmin:newUser.isAdmin}, "SECRET_KEY", {expiresIn: "1h"})

    res.cookie("token", token, {httpOnly:true}).status(201).json({
        token,
        newUser
    })


  } catch (error) {
    res.status(500).json({ message: error });
  }
};


const login = async (req, res, next) => {
    const { password, email } = req.body;
    try {
      const user = await User.findOne(email);
      if (user) {
        return response
          .status(400)
          .json({ message: "Böyle bir kullanıcı bulunmamakktadır.." });
      }

      const passwordCompare = await bcrypt.compare(password, user.password)

      if(!passwordCompare){
        response.status(400).json({message: "Parolalar eşleşmemektedir."})
      }
      
      const token = await jwt.sign({id:user._id, isAdmin:user.isAdmin}, "SECRET_KEY", {expiresIn: "1h"})
  
      res.cookie("token", token, {httpOnly:true}).status(200).json({
          token,
          newUser
      })
  
  
    } catch (error) {
      res.status(500).json({ message: error });
    }
  };


  module.exports = {register, login}