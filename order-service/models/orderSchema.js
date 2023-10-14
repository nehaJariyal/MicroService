const mongoose=require('./mongoose');
const userSchema = new mongoose.Schema({
    customerName: {
       type: String,
       require: true,
    },
    customerEmail: {
       type: String,
       require: true,
     
      },
    shippingAddress: {
       type: String,
       require: true,
    },
    products: [{
      name: {
         type: String,
         required: true
     },
     price: {
         type: Number,
         required: true
     },
     quantity: {
         type: Number,
         required: true
     }
    }],
    orderStatus:{
     type:String,
     required: true
    },
      createAt:{
         type:Date,
      }, 
      updateAt:{
         type:Date,
    },
   },{timestamps:true});
  module.exports=mongoose.model("orders", userSchema);