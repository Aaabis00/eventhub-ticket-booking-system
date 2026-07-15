const express = require("express");
const router = express.Router();

const User = require("../models/User");

// User Signup
router.post("/signup", async (req, res) => {

    try {

        const user = new User(req.body);

        await user.save();

        res.status(201).json({
            message: "User Registered Successfully"
        });

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// User Login
router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email,
            password
        });

        if (!user) {

            return res.status(404).json({
                message: "Invalid Email or Password"
            });

        }

        res.json(user);

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// Get All Users
router.get("/", async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;