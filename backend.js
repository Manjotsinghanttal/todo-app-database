const express = require("express");
const mongoose = require("mongoose");

// Load environment variables safely
require("dotenv").config();

const { userRouter } = require("./route/user.js");
const { todoRouter } = require("./route/todo.js");

const app = express();
const PORT = process.env.PORT || 3000; // Use environment variable or default to 3000

//body parse middleware
app.use(express.json());

// Route handlers
app.use('/api/v1/user', userRouter);
app.use('/api/v1/todo', todoRouter);

// Database and server entry point
async function main() {
    try {
        if (!process.env.MONGO_URL) {
            throw new Error("MONGO_URL is not defined in your .env file");
        }

        await mongoose.connect(process.env.MONGO_URL);
        console.log('Successfully connected to MongoDB.');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start the application:', error.message);
        process.exit(1); // Stop the process if it can't connect to the DB
    }
}

main();
