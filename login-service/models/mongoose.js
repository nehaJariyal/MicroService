const logger= require('./logger.js')
const mongoose =require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => logger.info(" user Connected to MongoDB"))
  .catch((error) => logger.error(error,"mongodb  is not connected"));

  module.exports=mongoose;

