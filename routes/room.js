const { createRoom, updateRoom, deleteRoom, getDetailRoom, getAllRoom } = require('../controllers/room.js');
const {adminControl} = require("../middleware/verify.js")

const express = require('express');

const router = express.Router();

router.post('/createRoom/:id/:hotelid', adminControl, createRoom);
router.put('/updateRoom/:id', adminControl, updateRoom);
router.get('/getDetailRoom/:id', getDetailRoom);
router.get('/deleteRoom/:id/:hotelid', adminControl, deleteRoom);
router.get('/getAllRoom', getAllRoom);



module.exports = router;
