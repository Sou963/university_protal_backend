const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv=require("dotenv");
dotenv.config();
const port = process.env.PORT || 5000;
const connectDB=require('./config/db');
const path = require("path"); 
const cors = require("cors");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
  res.send("server is running");
});
async function startServer() {
  await connectDB();
  app.listen(port, () => {
    console.log(`server is running on port http://localhost:${port}`);
  });
}
app.use('/api/semester',require('./route/semesterroutes'));

app.get('/test', (req, res) => {
  res.sendFile(path.join(__dirname, './public/semester.html'));
});

startServer();
