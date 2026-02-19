const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = express();
const pinRoute = require("./routes/pins")

dotenv.config();

app.use(express.json()) 

mongoose
  .connect('mongodb+srv://naitikdhiman06:TN3uoikfzpYgC27L@cluster0.v71hw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => {
    console.log("MongoDB Connected!");
  })
  .catch((err) => console.log(err));

app.use("/api/pins", pinRoute);

app.listen(8800, () => {
    console.log("Backend server is running");
});