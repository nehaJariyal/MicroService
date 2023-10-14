const express = require("express");
require('dotenv').config()
const app = express();
const indexRouter = require("../order-service/routes/index.js");
const logger = require("./models/logger.js");
const PORT = process.env.PORT
const cors=require('cors');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);




app.listen(PORT, () => {
    logger.info(`connect server port ${PORT}`);
  });
  