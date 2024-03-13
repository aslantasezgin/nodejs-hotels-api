const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    res.status(401).json({ message: "Login değilsin" });
  }

  jwt.verify(token, "SECRET_KEY", (err, user) => {
    if (err) {
        res.status(401).json({message: "Token geçersiz"})
    } else {
      req.user = user;
    }
  });
};


const verifyUser = (req, res, next) => {
    verifyToken(req,res, next, () => {
        if(req.user.id == req.params.id || req.user.isAdmin){
        next()
        }else{
         res.status(500).json({message:"Login Değilsin"})
        }
    })
  };


  const adminControl = (req, res, next) => {
    verifyToken(req,res, next, () => {
        if(req.user.isAdmin){
        next()
        }else{
         res.status(500).json({message:"Admin Değilsin"})
        }
    })
  };

  module.exports = {verifyToken, verifyUser, adminControl}
