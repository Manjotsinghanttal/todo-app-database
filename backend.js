// Load environment variables safely
require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors")


const { userRouter } = require("./route/user.js");
const { todoRouter } = require("./route/todo.js");

//middleware
app.use(cors({ allowedHeaders: ['Content-Type', 'token', 'todoid'] }));
const PORT = process.env.PORT;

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

        app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running locally at http://localhost:${PORT}`);
        console.log(`Server is accessible on your Wi-Fi at http://192.168.31.223:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start the application:', error.message);
        process.exit(1); // Stop the process if it can't connect to the DB
    }
}

main();
