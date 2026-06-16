require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.use("/", require("./routes/studentRoutes"));

app.listen(process.env.PORT || 8000, () => {
    console.log("Server Running... ");
});