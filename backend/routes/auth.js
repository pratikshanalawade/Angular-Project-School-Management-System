const express = require('express');
const router = express.Router();
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("./../models/User.Model");

//Register route
//Post
router.post("/signup", async (req, res) => {

    const { name, email, password } = req.body;
    try {
        if (!name || !email || !password) {
            return res.status(400).json({ status: "N", message: "All fields are required" });

        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res
                .status(400)
                .json({ status: "N", message: "User already exists" });
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashPassword });
        await newUser.save();
        return res.status(201)
            .json({ status: "Y", message: "User registered succesfully" })
    }
    catch (error) {
        console.log(error)
        return res
            .status(500)
            .json({ status: "N", error: `Internal Server Error: ${error}` });

    }
});

//Login route
//Post
router.post("/login", async (req, res) => {

    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ status: "N", message: "All fields are required" });

        }
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res
                .status(400)
                .json({ status: "N", message: "Invalid email or password" });
        }
        const isvalidPassword = await bcrypt.compare(password, existingUser.password);
        if (!isvalidPassword) {
            return res
                .status(400)
                .json({ status: "N", message: "Invalid email or password" });

        }
        const token = jwt.sign({
            userId: existingUser._id,
            email: existingUser.email,
            name: existingUser.name
        },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return res.status(200)
            .json({ status: "Y", message: "Loged in Succesfully",token,
                User:
                {
                    id:existingUser._id,
                    name:existingUser.name, 
                    email:existingUser.name}
             })
    }
    catch (error) {
        console.log(error)
        return res
            .status(500)
            .json({ status: "N", error: `Internal Server Error: ${error}` });

    }
});


module.exports = router;
