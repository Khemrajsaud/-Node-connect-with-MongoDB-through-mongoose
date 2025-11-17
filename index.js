import mongoose from "mongoose";

async function dbConnection(){
   await mongoose.connect("mongodb://localhost:27017/demoDB");
   const schema = mongoose.Schema({
    name:String,
    email: String,
    age: Number
   })
   const studentModel = mongoose.model('students', schema);
   const result = await studentModel.find();
   console.log(result);
   


}
dbConnection()