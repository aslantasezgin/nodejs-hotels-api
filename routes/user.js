const {updateUser, deleteUser, detailUser, allUser} = require("../controllers/user.js")
const {adminControl, verifyUser} = require("../middleware/verify.js")

const express = require('express');

const router = express.Router();

router.get("/allUsers", adminControl, allUser)
router.get("/detailUser:id", verifyUser, detailUser)
router.put("/updateUser:id", verifyUser, updateUser)
router.delete("/deleteUser:id",deleteUser)



module.exports = router