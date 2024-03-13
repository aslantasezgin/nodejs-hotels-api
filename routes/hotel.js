const {createHotel, updateHotel, deleteHotel, getSingleHotel,getAllHotel , typeByCount, typeByCity } = require('../controllers/hotel.js');
const {adminControl} = require("../middleware/verify.js")
const express = require('express');

const router = express.Router();

router.get('/typeByCity', getSingleHotel); 
router.get('/typeByCount', getSingleHotel); 
router.post('/createHotel', adminControl, createHotel);
router.put('/updateHotel/:id', adminControl, updateHotel);
router.delete('/deleteHotel/:id', adminControl, deleteHotel);
router.get('/getSingleHotel/:id', getSingleHotel); 
router.get('/getAllHotel', getAllHotel); 

module.exports = router;
