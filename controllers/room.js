const Hotel = require("../modules/Hotel.js");
const Room = require("../modules/Room.js");

const createRoom = async (req, res, next) => {
  const {hotelId} = req.params.hotelid;
  try {
    const room = await Room.create(req.body);
    await Hotel.findByIdAndUpdate(hotelId, { $push: { rooms: room._id } });
    res.status(200).json({ isSuccess: true, room });
  } catch (error) {
    res.status(500).json({ isSuccess: false, message: error });
  }
};

const updateRoom = async (req, res, next) => {
  const { id } = req.params;
  try {
    const room = await Room.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json({ isSuccess: true, room });
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

const deleteRoom = async (req, res, next) => {
    const { id } = req.params.id;
    const {hotelId} = req.params.hotelid;
    try {
      const room = await Room.findByIdAndDelete(id);
      res.status(200).json({ isSuccess: true, room });
      await Hotel.findByIdAndDelete(hotelId, { $pull: { rooms: id } });

    } catch (error) {
      res.status(500).json({ message: error });
    }
  };



const getDetailRoom = async (req, res, next) => {
    const { id } = req.params;
    try {
      const room = await Room.findById(id);
      res.status(200).json({ isSuccess: true, room });
    } catch (error) {
      res.status(500).json({ message: error });
    }
  };

  const getAllRoom = async (req, res, next) => {
    try {
      const room = await Room.find();
      res.status(200).json({ isSuccess: true, room });
    } catch (error) {
      res.status(500).json({ message: error });
    }
  };

module.exports = { createRoom, updateRoom, deleteRoom, getDetailRoom, getAllRoom };
