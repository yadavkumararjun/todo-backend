// Core Module
const path = require("path");

// External Module
const cors = require("cors");
const express = require("express");
require("dotenv").config();
const MONGO_URL = process.env.MONGO_URL;
const PORT = process.env.PORT || 3000;

//Local Module

const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/errors");
const todoitemRouter = require("./routes/todoItemRouter");  
const { default: mongoose } = require("mongoose");

const app = express();



app.use(express.urlencoded());
app.use(express.static(path.join(rootDir, "public")));
app.use(cors());
app.use(express.json());
app.use(todoitemRouter);
app.use(errorsController.pageNotFound);





mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting with MongoDB ", err);
  });


