const express = require("express");
const userRouter = express.Router();
const { userModel } = require("../db.js");
const bcrypt = require("bcrypt");
const jsonWebToken = require("jsonwebtoken");
const zod = require("zod");
require("dotenv").config();

// Variable
const jwt_secret = process.env.JWT_SECRET;

// Routes
userRouter.post('/signin', async (req, res) => {
    try {
        const userName = req.body.email;
        const password = req.body.password;

        const user = await userModel.findOne({ email: userName});
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(403).json({ message: "Incorrect password" });
        }

        const token = jsonWebToken.sign({ id: user._id }, jwt_secret);
        return res.json({ token: token });
    } catch (e) {
        console.error(e);
        return res.status(500).json({ message: "internal server error" });
    }
});

userRouter.post('/signup', async (req, res) => {
    const requireBody = zod.object({
        firstName: zod.string().min(3).max(50),
        lastName: zod.string().min(3).max(50),
        email: zod.string().min(3).max(50).email(),
        password: zod.string().min(3).max(20)
    });

    const parsedData = requireBody.safeParse(req.body);

    if (!parsedData.success) {
        return res.status(400).json({
            message: "Incorrect-Format",
            errors: parsedData.error.errors
        });
    }

    try {
        const firstName = req.body.firstName;
        const lastName = req.body.lastName;
        const email = req.body.email;
        const hashedPassword = await bcrypt.hash(req.body.password, 5);
        
        await userModel.create({
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: hashedPassword
        });
    
        return res.json({
            message: "Congratulations! You are signed Up, Welcome"
        });
    } catch (e) {
        console.error("Registration error:", e);
        return res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = {
    userRouter: userRouter
};
