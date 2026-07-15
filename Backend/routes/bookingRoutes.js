const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");

// Add Booking
router.post("/", async (req, res) => {
    try {

        const booking = new Booking(req.body);

        await booking.save();

        res.status(201).json({
            message: "Booking Successful"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});

// Get All Bookings
router.get("/", async (req, res) => {

    try {

        const bookings = await Booking.find();

        res.json(bookings);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
// Cancel Booking
router.delete("/:id", async (req, res) => {

    try {

        await Booking.findByIdAndDelete(req.params.id);

        res.json({
            message: "Booking Cancelled Successfully"
        });

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
module.exports = router;