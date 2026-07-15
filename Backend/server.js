const express = require("express");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoutes");
const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const Event = require("./models/Event");
const defaultEvents = require("./data/events");
const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose
    .connect("mongodb://127.0.0.1:27017/eventhub")
    .then(async () => {

        console.log("MongoDB Connected Successfully");

        const count = await Event.countDocuments();

        if (count === 0) {

            await Event.insertMany(defaultEvents);

            console.log("Default Events Added");

        }

    })
    .catch((err) => {

        console.log(err);

    });

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to EventHub Backend");
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});