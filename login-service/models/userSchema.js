const mongoose=require('./mongoose.js');
const userSchema = new mongoose.Schema({
    name: {
       type: String,
       require: true,
       
    },
    email: {
       type: String,
       require: true,
     
      },
    password: {
       type: String,
       require: true,

    },
    contactNumber: {
       type: String,
    },
      createAt:{
         type:Date,
      }, 
      updateAt:{
         type:Date,
    },
   },{timestamps:true});
   
  const User = mongoose.model("User", userSchema);

module.exports = User;
  