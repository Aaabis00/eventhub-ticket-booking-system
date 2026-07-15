const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    userName: {
        type: String,
        required: true
    },

    userEmail: {
        type: String,
        required: true
    },

    eventName: {
        type: String,
        required: true
    },

    image: {
        type: String,
        required: true
    },

    venue: {
        type: String,
        required: true
    },

    date: {
        type: String,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    seats: {
        type: [String],
        required: true
    },

    ticketCount: {
        type: Number,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    totalPrice: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        required: true
    },

    bookingDate: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Booking", bookingSchema);