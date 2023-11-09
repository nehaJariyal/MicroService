const express = require("express");
require('dotenv').config()
const app = express();
const indexRouter = require("./routes/index.js");
const logger = require("./models/logger.js");
const PORT = process.env.PORT
const cors=require('cors');


const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

app.use('/api-docs', swaggerUi.serve);
app.get('/api-docs', swaggerUi.setup(swaggerDocument));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);
app.use(cors())



app.listen(PORT, () => {
    logger.info(`connect server port ${PORT}`);
  });
  