const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config({ path: "./config/.env" });

const app = express();
const connectDB = require("./config/db");
const morgon = require('morgan');
const cors = require('cors');

//Middleware
app.use(express.json());
app.use(morgon("dev"));
app.use(cors());
  
// import Routes
const contactRoutes = require('./routes/contact');
const eventRoutes = require('./routes/event');
const galleryRoutes=require('./routes/gallery');
const noticeRoutes =require('./routes/notice');
const teacherRoutes = require('./routes/teacher');
const authRoutes = require('./routes/auth');

//using routes
app.use('/api/event', eventRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/notice', noticeRoutes);
app.use('/api/teacher', teacherRoutes);
app.use("/api/auth",authRoutes);

connectDB();
const PORT = process.env.PORT || 3000;


    
app.get("/", (req, res) => {
 return res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
