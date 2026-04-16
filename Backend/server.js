import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js'
import dotenv from "dotenv";
dotenv.config();
import "./config/cloudinary.js"; 
import eventRoutes from './routes/eventRoutes.js'
import booking from './routes/booking.js'
const app = express();

import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
const url = process.env.MONGO_URI;
const connectDb = async ()=>{
    await mongoose.connect(url);
}
connectDb()
.then(()=>{
    console.log("db connected");
}).catch((err)=>{
    console.log(err.message);
})

app.use(cors({
    origin: "https://eventmanagementsystem-rajprabhakar.onrender.com",
    credentials: true 
}));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Server working");
});
app.use("/api/auth",userRoutes);
app.use("/api/events",eventRoutes);
app.use("/api/bookings",booking);

app.listen(8080,()=>{
    console.log("app is running");
})