const express = require("express");
const router = express.Router();

const Event = require("../models/Event");

// ===============================
// Get All Events
// ===============================

router.get("/", async (req, res) => {

    try {

        const events = await Event.find();

        res.json(events);

    }

    catch (err) {

        console.log("GET EVENTS ERROR:");
        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

});

// ===============================
// Add Event
// ===============================

router.post("/", async (req, res) => {

    try {

        console.log("Incoming Data:");
        console.log(req.body);

        const event = new Event(req.body);

        await event.save();

        console.log("Event Saved Successfully");

        res.status(201).json({
            message: "Event Added Successfully"
        });

    }

    catch (err) {

        console.log("ADD EVENT ERROR:");
        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

});

// ===============================
// Delete Event
// ===============================

router.delete("/:id", async (req, res) => {

    try {

        await Event.findByIdAndDelete(req.params.id);

        res.json({
            message: "Event Deleted Successfully"
        });

    }

    catch (err) {

        console.log("DELETE EVENT ERROR:");
        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;